import {
    Column,
    CreateDateColumn,
    Entity,
    ManyToOne,
    PrimaryGeneratedColumn,
  } from 'typeorm';
  
  import { User } from '../../users/entities/user.entity';
  import { Project } from '../../projects/entities/project.entity';
  
  @Entity('investments')
  export class Investment {
    @PrimaryGeneratedColumn('uuid')
    id: string;
  
    @Column({ type: 'decimal', precision: 10, scale: 2 })
    amount: number;
  
    @ManyToOne(() => User, { onDelete: 'CASCADE' })
    investor: User;
  
    @Column()
    investorId: string;
  
    @ManyToOne(() => Project, { onDelete: 'CASCADE' })
    project: Project;
  
    @Column()
    projectId: string;
  
    @CreateDateColumn({ type: 'datetime', precision: 6 })
    date: Date;
  }