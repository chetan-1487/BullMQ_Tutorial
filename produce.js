const {Queue} = require('bullmq')

const notificationQueue = new Queue('email-queue');

async function init() {
  const res=await notificationQueue.add('email to chetan', {
    email:"chetan@12345.com",
    subject:"welcomw mess",
    body:"Hey hello, welcome"
  });
  console.log("job added to queue", res.id);
}

init();