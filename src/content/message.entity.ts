import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Message {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  sender: string;

  @Column()
  subject: string;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  date: Date;

  @Column({ default: false })
  isRead: boolean;

  @Column({ default: 'normal' })
  priority: string;

  @Column({ type: 'text', nullable: true })
  content: string;
}
