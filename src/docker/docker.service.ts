import { Injectable } from '@nestjs/common';
import Docker from 'dockerode';

@Injectable()
export class DockerService {
    private docker: Docker;

    constructor() {
        // Configuramos la conexión para el entorno de Windows
        this.docker = new Docker({ socketPath: '//./pipe/docker_engine' });
    }

    // Método para obtener todos los contenedores (activos e inactivos)
    async getContainers() {
        try {
            // El { all:true } le dice a Docker que traiga hasta los detenidos
            const containers = await this.docker.listContainers({ all: true });

            // Mapeamos la respuesta cruda de Docker a la estructura que espera nuestro React
            return containers.map(container => ({
                id: container.Id.substring(0, 8), // Tomamos solo los primeros 8 caracteres del ID
                name: container.Names[0].replace('/', ''), // Doccker devuelve los nombres con una barra diagonal al inicio
                image: container.Image,
                state: container.State,
                ports: container.Ports.map(p => `${p.PublicPort || p.PrivatePort}`).join(', ') || 'N/A'
            }));
        } catch (error) {
            console.error('Error al conectar con Docker:', error);
            throw new Error('No se pudo obtener la lista de contenedores');
        }
    }

    // Método para iniciar un contenedor
    async startContainer(id: string) {
        try {
            const container = this.docker.getContainer(id);
            await container.start();
            return { message: `Contenedor ${id} iniciado correctamente` };
        } catch (error) {
            console.error(`Error al iniciar el contenedor ${id}:`, error);
            throw new Error('No se pudo iniciar el contenido');
        }
    }

    // Método para detener un contenedor
    async stopContainer(id: string) {
        try {
            const container = this.docker.getContainer(id);
            await container.stop();
            return { message: `Contenedor ${id} detenido correctamente` };
        } catch (error) {
            console.error(`Error al detener el contenedor ${id}:`, error);
            throw new Error('No se pudo detener el contenedor');
        }
    }
}
