import {
    Column,
    CreateDateColumn,
    Entity,
    ManyToOne,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
  } from 'typeorm';
  
  import { User } from '../../users/entities/user.entity';
  
  @Entity('projects')
  export class Project {
    @PrimaryGeneratedColumn('uuid')
    id: string;
  
    @Column({ type: 'varchar', length: 255 })
    title: string;
  
    @Column({ type: 'text' })
    description: string;
  
    @Column({ type: 'decimal', precision: 10, scale: 2 })
    budget: number;
  
    @Column({ type: 'varchar', length: 255 })
    category: string;
  
    @ManyToOne(() => User, { onDelete: 'CASCADE' })
    owner: User;
  
    @Column()
    ownerId: string;
  
    @CreateDateColumn({ type: 'datetime', precision: 6 })
    createdAt: Date;
  
    @UpdateDateColumn({ type: 'datetime', precision: 6 })
    updatedAt: Date;
  }