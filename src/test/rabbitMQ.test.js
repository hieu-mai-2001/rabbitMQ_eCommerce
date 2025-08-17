"use strict";

import { connectToRabbitMQTest } from "../dbs/init.rabbit.js";

describe("Test RabbitMQ Connection", () => {
  it("Should connect to successful RabbitMQ", async () => {
    const result = await connectToRabbitMQTest();
    expect(result).toBeUndefined();
  });
});
