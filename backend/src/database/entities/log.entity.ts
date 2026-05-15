import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('sys_logs')
export class LogEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'user_id', nullable: true })
  userId: number;

  @Column({ length: 50, nullable: true, comment: '用户名' })
  username: string;

  @Column({ length: 20, comment: '操作类型' })
  action: string;

  @Column({ length: 200, nullable: true, comment: '操作描述' })
  description: string;

  @Column({ length: 50, nullable: true, comment: 'IP地址' })
  ip: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
