import { Column, CreateDateColumn, Entity, JoinColumn, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { CustomerEntity } from "./customer.entity";

enum PaymentStatus {
    PENDING = 'pending',
    COMPLETED = 'completed',
    CANCELLED = 'cancelled'
}

@Entity('payments')
export class PaymentEntity {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    reference!: string;

    @Column()
    hash!: string;

    @Column()
    customer_id!: number;

    @Column({ type: 'decimal', precision: 10 })
    amount!: number;

    @Column({ type: 'enum', enum: PaymentStatus, default: PaymentStatus.PENDING })
    status

    @CreateDateColumn()
    created_at?: Date;

    @UpdateDateColumn()
    updated_at?: Date;

    @OneToMany(() => CustomerEntity, (customer) => customer.payments)
    @JoinColumn({ referencedColumnName: 'customer_id'})
    customer?: CustomerEntity;
}