import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity('notices')
export class Notice {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ type: 'text' })
  content: string;

  @Column({ default: 'Important' })
  category: string;

  @Column({ nullable: true })
  categoryColor: string;

  @Column({ nullable: true })
  authorName: string;

  @Column({ nullable: true })
  authorRole: string;

  @Column('simple-array', { nullable: true })
  attachments: string[];

  @CreateDateColumn()
  date: Date;
}
