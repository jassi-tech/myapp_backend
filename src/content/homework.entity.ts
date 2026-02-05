import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('homework')
export class Homework {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  subject: string;

  @Column({ nullable: true })
  subjectColor: string;

  @Column()
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column()
  dueDate: Date;

  @Column({ default: 'Pending' })
  status: string;

  @Column({ default: 'Medium' })
  priority: string;

  @Column('simple-array', { nullable: true })
  attachments: string[];

  @CreateDateColumn()
  assignedDate: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
