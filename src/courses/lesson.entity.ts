import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Course } from './course.entity';

@Entity('lessons')
export class Lesson {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column()
  duration: string;

  @Column({ type: 'int' })
  order: number;

  @Column({ nullable: true })
  videoUrl: string;

  @Column({ nullable: true })
  thumbnail: string;

  @Column({ default: false })
  isFree: boolean;

  @Column({ default: false })
  isPreview: boolean;

  @ManyToOne(() => Course, (course) => course.lessons)
  course: Course;

  @Column('json', { nullable: true })
  resources: { type: string; title: string; url: string }[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
