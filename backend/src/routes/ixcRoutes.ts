import { Router } from 'express';
import { IXCConfig } from '../models/IXCConfig';
import { IXCTicket } from '../models/IXCTicket';
import { fiberNetService } from '../services/IXC/FiberNetService';

const router = Router();

router.post('/config', async (req, res) => {
  try {
    const { fiber_api_url, fiber_api_token, sync_interval, auto_open_ticket, auto_close_ticket } = req.body;
    
    let config = await IXCConfig.findOne();
    if (!config) {
      config = await IXCConfig.create({
        fiber_api_url: fiber_api_url || 'https://api.centralfiber.online',
        fiber_api_token,
        sync_interval: sync_interval || 60,
        auto_open_ticket: auto_open_ticket ?? true,
        auto_close_ticket: auto_close_ticket ?? true,
        active: true,
      });
    } else {
      await config.update({
        fiber_api_url: fiber_api_url || config.fiber_api_url,
        fiber_api_token,
        sync_interval: sync_interval || config.sync_interval,
        auto_open_ticket: auto_open_ticket ?? config.auto_open_ticket,
        auto_close_ticket: auto_close_ticket ?? config.auto_close_ticket,
      });
    }
    
    await fiberNetService.initialize(config);
    res.json(config);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/config', async (req, res) => {
  try {
    const config = await IXCConfig.findOne();
    if (!config) {
      return res.status(404).json({ error: 'IXC not configured' });
    }
    res.json(config);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/customers/:cpf', async (req, res) => {
  try {
    const config = await IXCConfig.findOne({ where: { active: true } });
    if (!config) {
      return res.status(400).json({ error: 'IXC not configured' });
    }

    await fiberNetService.initialize(config);
    const customer = await fiberNetService.getCustomerByCpf(req.params.cpf);
    
    if (!customer) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    res.json(customer);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/boleto/search', async (req, res) => {
  try {
    const config = await IXCConfig.findOne({ where: { active: true } });
    if (!config) {
      return res.status(400).json({ error: 'IXC not configured' });
    }

    await fiberNetService.initialize(config);
    const { cpf } = req.body;
    
    if (!cpf) {
      return res.status(400).json({ error: 'CPF is required' });
    }

    const result = await fiberNetService.searchByCpf(cpf);
    if (!result) {
      return res.status(404).json({ error: 'No data found for this CPF' });
    }

    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/boleto/pix/:faturaId', async (req, res) => {
  try {
    const config = await IXCConfig.findOne({ where: { active: true } });
    if (!config) {
      return res.status(400).json({ error: 'IXC not configured' });
    }

    await fiberNetService.initialize(config);
    const pix = await fiberNetService.getPix(parseInt(req.params.faturaId));
    
    if (!pix) {
      return res.status(404).json({ error: 'PIX not found' });
    }

    res.json(pix);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/contract/terms/:contractId', async (req, res) => {
  try {
    const config = await IXCConfig.findOne({ where: { active: true } });
    if (!config) {
      return res.status(400).json({ error: 'IXC not configured' });
    }

    await fiberNetService.initialize(config);
    const terms = await fiberNetService.listTerms(parseInt(req.params.contractId));
    res.json(terms);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/contract/sign', async (req, res) => {
  try {
    const { term_id, customer_id, cpf, whatsapp_number, ip_address, latitude, longitude } = req.body;
    res.json({ success: true, message: 'Signature recorded (mock)' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/contract/pdf/:contractId', async (req, res) => {
  try {
    const config = await IXCConfig.findOne({ where: { active: true } });
    if (!config) {
      return res.status(400).json({ error: 'IXC not configured' });
    }

    await fiberNetService.initialize(config);
    const pdf = await fiberNetService.getContractPdf(parseInt(req.params.contractId));
    
    if (!pdf) {
      return res.status(404).json({ error: 'Contract PDF not found' });
    }

    res.json({ base64: pdf });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/ticket/open', async (req, res) => {
  try {
    const config = await IXCConfig.findOne({ where: { active: true } });
    if (!config || !config.auto_open_ticket) {
      return res.json({ skipped: true, reason: 'Auto open disabled' });
    }

    await fiberNetService.initialize(config);
    const { customer_id, ticket_id, cpf, descricao } = req.body;
    
    const fiberTicket = await fiberNetService.createTicket(customer_id, descricao || 'Atendimento via WhatsApp');
    
    if (fiberTicket) {
      const ticket = await IXCTicket.create({
        fiber_ticket_id: fiberTicket.id,
        ticket_id,
        customer_id,
        cpf,
        status: 'open',
        protocol: `WT-${fiberTicket.id}`,
        opened_at: new Date(),
      });
      res.json({ ticket, fiberTicket });
    } else {
      res.status(500).json({ error: 'Failed to create ticket on Fiber-NET' });
    }
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/ticket/close', async (req, res) => {
  try {
    const config = await IXCConfig.findOne({ where: { active: true } });
    if (!config || !config.auto_close_ticket) {
      return res.json({ skipped: true, reason: 'Auto close disabled' });
    }

    await fiberNetService.initialize(config);
    const { ticket_id, observacao } = req.body;
    
    const ixcTicket = await IXCTicket.findOne({ 
      where: { ticket_id, status: 'open' },
      order: [['created_at', 'DESC']],
    });

    if (!ixcTicket || !ixcTicket.fiber_ticket_id) {
      return res.status(404).json({ error: 'No open protocol found' });
    }

    const success = await fiberNetService.closeTicket(ixcTicket.fiber_ticket_id, observacao || 'Ticket encerrado');
    
    if (success) {
      await ixcTicket.update({
        status: 'closed',
        closed_at: new Date(),
      });
    }

    res.json({ success, ticket: ixcTicket });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/tickets/:customerId', async (req, res) => {
  try {
    const { customerId } = req.params;
    const tickets = await IXCTicket.findAll({
      where: { customer_id: customerId },
      order: [['opened_at', 'DESC']],
    });
    res.json(tickets);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/health', async (req, res) => {
  try {
    const config = await IXCConfig.findOne({ where: { active: true } });
    if (!config) {
      return res.json({ status: 'not_configured' });
    }
    res.json({ status: 'configured', last_sync: config.last_sync });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;