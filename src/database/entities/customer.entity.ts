import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { PaymentEntity } from "./payment.entity";

@Entity('customers')
export class CustomerEntity {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    name!: string;

    @Column()
    email!: string;
    
    @Column()
    password!: string;

    @Column({ default: false })
    is_enabled!: boolean

    @CreateDateColumn()
    created_at?: Date;

    @UpdateDateColumn()
    updated_at?: Date;

    @OneToMany(() => PaymentEntity, (payments) => payments.customer)
    payments?: PaymentEntity[];
}