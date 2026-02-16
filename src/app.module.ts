import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { SchoolModule } from './school/school.module';
import { UsersModule } from './users/users.module';
import { StudentsModule } from './students/students.module';
import { SchoolModule } from './school/school.module';

@Module({
  imports: [UsersModule, SchoolModule, StudentsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
