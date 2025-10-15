import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { AppService } from './app.service';

@Controller('/devs')

export class AppController {
  constructor(private readonly appService: AppService) {}

  data : any[] = []
  @Get()
  getHello() {
    return this.data
  }


  @Get(":id")
  getSingleId(@Param('id') id : number){
      return id
  }




   @Post()
  createDev(@Body() devs) {
    this.data.push(devs); 

    return {
      message: 'Data created successfully',
      data: devs,
    };
  }
}
