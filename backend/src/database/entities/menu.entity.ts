import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  ManyToMany,
} from 'typeorm';
import { RoleEntity } from './role.entity';

@Entity('sys_menus')
export class MenuEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50, comment: '菜单名称' })
  name: string;

  @Column({ length: 100, nullable: true, comment: '菜单路径' })
  path: string;

  @Column({ length: 50, nullable: true, comment: '图标' })
  icon: string;

  @Column({ name: 'sort_order', default: 0, comment: '排序' })
  sortOrder: number;

  @Column({ default: true, comment: '是否可见' })
  visible: boolean;

  @ManyToOne(() => MenuEntity, (menu) => menu.children)
  parent: MenuEntity;

  @OneToMany(() => MenuEntity, (menu) => menu.parent)
  children: MenuEntity[];

  @ManyToMany(() => RoleEntity, (role) => role.menus)
  roles: RoleEntity[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
