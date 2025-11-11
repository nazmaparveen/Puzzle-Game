// import { NestFactory } from '@nestjs/core';
// import { AppModule } from './app.module';
// import { ValidationPipe } from '@nestjs/common';
// import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

// async function bootstrap() {
//   const app = await NestFactory.create(AppModule);

//   // ✅ Enable CORS properly
//   app.enableCors({
//     origin: 'http://localhost:3000',  // your frontend origin
//     credentials: true,                // allow cookies/auth headers
//     methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
//     allowedHeaders: ['Content-Type', 'Authorization'],
//   });

//   // ✅ Enable global validation
//   app.useGlobalPipes(
//     new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }),
//   );

//   // Swagger setup
//   const config = new DocumentBuilder()
//     .setTitle('Database Integration API')
//     .setDescription('API documentation for the Login')
//     .setVersion('1.0')
//     .addBearerAuth(
//       {
//         type: 'http',
//         scheme: 'bearer',
//         bearerFormat: 'JWT',
//         name: 'Authorization',
//         description: 'Enter JWT token',
//         in: 'header',
//       },
//       'access-token',
//     )
    
//     .build();

//   const document = SwaggerModule.createDocument(app, config);
//   SwaggerModule.setup('api/docs', app, document);

//   await app.listen(4000);
//   console.log('Backend running on http://localhost:4000');
//   console.log('Swagger docs at http://localhost:4000/api/docs');
// }

// bootstrap();


// main.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: ['http://localhost:8081', 'http://192.168.1.11:8081'],
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  await app.listen(4000, '0.0.0.0'); // ✅ allow LAN access
}
bootstrap();
