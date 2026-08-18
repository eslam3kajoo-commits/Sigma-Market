"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const config_1 = require("./config");
const prisma_1 = require("./utils/prisma");
const server = app_1.default.listen(config_1.config.port, () => {
    console.log(`==================================================`);
    console.log(`Smart Warranty Platform Server Running`);
    console.log(`Environment: ${config_1.config.nodeEnv}`);
    console.log(`URL:         http://localhost:${config_1.config.port}`);
    console.log(`==================================================`);
});
// Graceful shutdown handling
const gracefulShutdown = async () => {
    console.log('\nShutting down Smart Warranty Platform server...');
    server.close(async () => {
        await prisma_1.prisma.$disconnect();
        console.log('Database connection closed.');
        process.exit(0);
    });
};
process.on('SIGINT', gracefulShutdown);
process.on('SIGTERM', gracefulShutdown);
