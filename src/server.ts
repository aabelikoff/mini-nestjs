import "reflect-metadata";
import { BooksModule } from "./apps/books/books.module";
import { Factory } from "./nest-core/platform-express/deprecated.factory";
import { TimingInterceptor, WrapResponseInterceptor } from "./apps/common/interceptors";
import { GlobalExceptionFilter } from "./apps/filters/global-exception.filter";
import { NestFactory } from "./nest-core/platform-express/nest-factory";
import { AppModule } from "./apps/app.module";

process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception:", err);
  // Handle the error or exit the process
  // process.exit(1); // Uncomment to exit the process
});

// const app = Factory([BooksModule]);
// app.useGlobalInterceptors(TimingInterceptor, WrapResponseInterceptor);
// app.useGlobalFilters(new GlobalExceptionFilter());

// const port = 8081;

// app.listen(port, () => console.log(`Mini-Nest listening on http://localhost:${port}`));

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalInterceptors(TimingInterceptor, WrapResponseInterceptor);
  app.useGlobalFilters(new GlobalExceptionFilter());

  await app.listen(8081);
  console.log("Mini-Nest listening on http://localhost:8081");
}

bootstrap().catch((e) => {
  console.error(e);
  process.exit(1);
});
