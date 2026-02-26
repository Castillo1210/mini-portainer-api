import { Controller, Get, Post, Param } from '@nestjs/common';
import { DockerService } from './docker.service';

@Controller('api/containers')
export class DockerController {
    constructor(private readonly dockerService: DockerService) {}

    @Get()
    async getAllContainers() {
        return await this.dockerService.getContainers();
    }

    // NUEVA RUTA: POST /api/containers/:id/start
    @Post(':id/start')
    async start(@Param('id') id: string) {
        return await this.dockerService.startContainer(id);
    }

    // NUEVA RUTA: POST /api/containers/:id/stop
    @Post(':id/stop')
    async stop(@Param('id') id: string) {
        return await this.dockerService.stopContainer(id);
    }
}
