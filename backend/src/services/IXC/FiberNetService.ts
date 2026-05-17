import axios, { AxiosInstance } from 'axios';
import { IXCConfig } from '../../models/IXCConfig';

const fiberNetDefaults = {
  baseUrl: 'https://api.centralfiber.online',
  timeout: 30000,
};

const createFiberNetClient = (baseUrl: string, token: string): AxiosInstance => {
  return axios.create({
    baseURL: baseUrl,
    timeout: fiberNetDefaults.timeout,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  });
};

const getFiberNetEndpoints = () => ({
  buscarPorCpf: '/api/buscar',
  buscarBoletos: '/api/boletos/buscar-cpf',
  buscarPix: '/api/pix',
  segundaVia: '/api/boletos',
  listarTermos: '/api/contratos',
  assinarTermo: '/api/contratos/assinar',
  gerarPdf: '/api/contratos',
  criarTicket: '/api/tickets',
  listarTickets: '/api/tickets',
  fecharTicket: '/api/tickets',
  resumoFinanceiro: '/api/financeiro/resumo',
});

export class FiberNetService {
  private client: AxiosInstance | null = null;
  private config: IXCConfig | null = null;
  private endpoints = getFiberNetEndpoints();

  async initialize(config: IXCConfig): Promise<void> {
    this.config = config;
    this.client = createFiberNetClient(config.fiber_api_url, config.fiber_api_token);
  }

  private getClient(): AxiosInstance {
    if (!this.client) {
      throw new Error('FiberNetService not initialized');
    }
    return this.client;
  }

  async searchByCpf(cpf: string): Promise<any> {
    try {
      const response = await this.getClient().post(this.endpoints.buscarPorCpf, { cpf });
      return response.data;
    } catch (error: any) {
      console.error('Error searching by CPF:', error.message);
      return null;
    }
  }

  async searchInvoicesByCpf(cpf: string): Promise<any[]> {
    try {
      const response = await this.getClient().post(this.endpoints.buscarBoletos, { cpf });
      return response.data?.faturas || [];
    } catch (error: any) {
      console.error('Error searching invoices:', error.message);
      return [];
    }
  }

  async getPix(faturaId: number): Promise<any> {
    try {
      const response = await this.getClient().get(`${this.endpoints.buscarPix}/${faturaId}`);
      return response.data;
    } catch (error: any) {
      console.error('Error getting PIX:', error.message);
      return null;
    }
  }

  async getSecondVia(faturaId: number): Promise<string | null> {
    try {
      const response = await this.getClient().get(`${this.endpoints.segundaVia}/${faturaId}/segunda-via`);
      return response.data?.base64 || null;
    } catch (error: any) {
      console.error('Error getting second via:', error.message);
      return null;
    }
  }

  async listTerms(contractId: number): Promise<any[]> {
    try {
      const response = await this.getClient().get(`${this.endpoints.listarTermos}/${contractId}/termos`);
      return response.data || [];
    } catch (error: any) {
      console.error('Error listing terms:', error.message);
      return [];
    }
  }

  async signTerm(termId: number, ip: string): Promise<boolean> {
    try {
      await this.getClient().post(`${this.endpoints.assinarTermo}/${termId}`, { ip });
      return true;
    } catch (error: any) {
      console.error('Error signing term:', error.message);
      return false;
    }
  }

  async getContractPdf(contractId: number): Promise<string | null> {
    try {
      const response = await this.getClient().post(`${this.endpoints.gerarPdf}/${contractId}/pdf`);
      return response.data?.base64_document || null;
    } catch (error: any) {
      console.error('Error getting contract PDF:', error.message);
      return null;
    }
  }

  async createTicket(idCliente: number, descricao: string): Promise<any> {
    try {
      const response = await this.getClient().post(this.endpoints.criarTicket, {
        id_cliente: idCliente,
        descricao,
        id_departamento: '1',
      });
      return response.data;
    } catch (error: any) {
      console.error('Error creating ticket:', error.message);
      return null;
    }
  }

  async closeTicket(ticketId: number, mensagem: string = 'Ticket encerrado'): Promise<boolean> {
    try {
      await this.getClient().put(`${this.endpoints.fecharTicket}/${ticketId}/fechar`, {
        status: 'F',
        menssagem: mensagem,
      });
      return true;
    } catch (error: any) {
      console.error('Error closing ticket:', error.message);
      return false;
    }
  }

  async getCustomerByCpf(cpf: string): Promise<any> {
    try {
      const result = await this.searchByCpf(cpf);
      return result?.cliente || null;
    } catch (error: any) {
      console.error('Error getting customer:', error.message);
      return null;
    }
  }
}

export const fiberNetService = new FiberNetService();