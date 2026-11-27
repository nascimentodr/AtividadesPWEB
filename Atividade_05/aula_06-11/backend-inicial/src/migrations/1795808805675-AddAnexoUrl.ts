import { MigrationInterface, QueryRunner } from "typeorm";

export class AddAnexoUrl1795808805675 implements MigrationInterface {
    name = 'AddAnexoUrl1795808805675'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "tarefas" ADD "anexoUrl" character varying`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "tarefas" DROP COLUMN "anexoUrl"`);
    }

}
