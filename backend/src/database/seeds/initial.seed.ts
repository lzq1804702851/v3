import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { UserEntity, RoleEntity, MenuEntity } from '../entities';

@Injectable()
export class SeedService implements OnModuleInit {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepo: Repository<UserEntity>,
    @InjectRepository(RoleEntity)
    private readonly roleRepo: Repository<RoleEntity>,
    @InjectRepository(MenuEntity)
    private readonly menuRepo: Repository<MenuEntity>,
  ) {}

  async onModuleInit() {
    await this.seedRoles();
    await this.seedMenus();
    await this.seedAdminUser();
  }

  private async seedRoles() {
    const count = await this.roleRepo.count();
    if (count > 0) return;

    const roles = this.roleRepo.create([
      { code: 'admin', name: '超级管理员', description: '拥有系统所有权限' },
      { code: 'user', name: '普通用户', description: '基本操作权限' },
    ]);
    await this.roleRepo.save(roles);
    console.log('[Seed] 角色初始化完成');
  }

  private async seedMenus() {
    const count = await this.menuRepo.count();
    if (count > 0) return;

    const menus = this.menuRepo.create([
      { name: '首页', path: '/home', icon: 'mdi:home', sortOrder: 1 },
      { name: '监控中心', path: '/monitor', icon: 'mdi:monitor-dashboard', sortOrder: 2 },
      { name: '拓扑管理', path: '/topology', icon: 'mdi:graph', sortOrder: 3 },
      { name: '流程管理', path: '/flow', icon: 'mdi:flowchart', sortOrder: 4 },
      { name: '系统设置', path: '/settings', icon: 'mdi:cog', sortOrder: 5 },
    ]);
    await this.menuRepo.save(menus);
    console.log('[Seed] 菜单初始化完成');
  }

  private async seedAdminUser() {
    const exists = await this.userRepo.findOne({ where: { username: 'admin' } });
    if (exists) return;

    const adminRole = await this.roleRepo.findOne({ where: { code: 'admin' } });
    const passwordHash = await bcrypt.hash('admin123', 10);

    const admin = this.userRepo.create({
      username: 'admin',
      passwordHash,
      nickname: '管理员',
      active: true,
      roles: adminRole ? [adminRole] : [],
    });
    await this.userRepo.save(admin);
    console.log('[Seed] 管理员账号初始化完成 (admin / admin123)');
  }
}
