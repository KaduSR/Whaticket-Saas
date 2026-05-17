import { Table, Column, Model, PrimaryKey, AutoIncrement, CreatedAt, UpdatedAt } from "sequelize-typescript";

@Table({ tableName: 'ixc_configs' })
export class IXCConfig extends Model<IXCConfig> {
  @PrimaryKey
  @AutoIncrement
  @Column
  id: number;

  @Column
  fiber_api_url: string;

  @Column
  fiber_api_token: string;

  @Column
  sync_interval: number;

  @Column
  auto_open_ticket: boolean;

  @Column
  auto_close_ticket: boolean;

  @Column
  active: boolean;

  @Column
  last_sync: Date;

  @CreatedAt
  created_at: Date;

  @UpdatedAt
  updated_at: Date;
}