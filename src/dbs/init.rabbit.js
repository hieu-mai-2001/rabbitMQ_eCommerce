"use strict";
import amqp from "amqplib";

const connectToRabbitMQ = async () => {
  try {
    const connection = await amqp.connect("amqp://localhost");
    if (!connection) {
      throw new Error("Connect is not established");
    }

    const channel = await connection.createChannel();

    return { connection, channel };
  } catch (error) {
    console.log("Error: ", error);
    throw error;
  }
};

const connectToRabbitMQTest = async (params) => {
  try {
    const { connection, channel } = await connectToRabbitMQ();
    const queue = "queue-test";
    const message = "Connected successfully!";

    await channel.assertQueue(queue);
    await channel.sendToQueue(queue, Buffer.from(message));

    await connection.close();
  } catch (error) {
    console.log("Error: ", error);
    throw error;
  }
};

export { connectToRabbitMQ, connectToRabbitMQTest };
