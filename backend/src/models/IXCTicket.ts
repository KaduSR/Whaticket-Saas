import { Table, Column, Model, PrimaryKey, AutoIncrement, CreatedAt, UpdatedAt } from "sequelize-typescript";

@Table({ tableName: 'ixc_tickets' })
export class IXCTicket extends Model<IXCTicket> {
  @PrimaryKey
  @AutoIncrement
  @Column
  id: number;

  @Column
  fiber_ticket_id: number;

  @Column
  ticket_id: number;

  @Column
  customer_id: number;

  @Column
  cpf: string;

  @Column
  status: string;

  @Column
  protocol: string;

  @Column
  opened_at: Date;

  @Column
  closed_at: Date;

  @CreatedAt
  created_at: Date;

  @UpdatedAt
  updated_at: Date;
}