import {
    Column,
    CreateDateColumn,
    Entity,
    PrimaryGeneratedColumn,
    ManyToMany,
    JoinTable,
  } from 'typeorm';
  
  import { Interest } from '../../interests/entities/interests.entity';
  
  export enum UserRole {
    ENTREPRENEUR = 'entrepreneur',
    INVESTOR = 'investor',
    ADMIN = 'admin',
  }
  
  @Entity('users')
  export class User {
    @PrimaryGeneratedColumn('uuid')
    id: string;
  
    @Column({ type: 'varchar', length: 255, unique: true })
    email: string;
  
    @Column({ type: 'varchar', length: 255, select: false })
    password: string;
  
    @Column({ type: 'varchar', length: 255, nullable: true })
    firstname: string;
  
    @Column({ type: 'varchar', length: 255, nullable: true })
    lastname: string;
  
    @Column({
      type: 'enum',
      enum: UserRole,
      default: UserRole.ENTREPRENEUR,
    })
    role: UserRole;
  
    @ManyToMany(() => Interest)
    @JoinTable({
      name: 'user_interests',
      joinColumn: {
        name: 'userId',
        referencedColumnName: 'id',
      },
      inverseJoinColumn: {
        name: 'interestId',
        referencedColumnName: 'id',
      },
    })
    interests: Interest[];
  
    @CreateDateColumn({ type: 'datetime', precision: 6 })
    createdAt: Date;
  }