const {kafka} = require("./Client.js");

async function start(){
    const admin =  kafka.admin();
    console.log("admin connecting..");
    admin.connect();
    console.log("admin connection suceed..ok");

    console.log("creeting topic...");

    await admin.createTopics({
        topics:[
            {
                topic:"rider-update",
                numPartitions:2,
            }
        ]
    })

    console.log("topic created");
    console.log("disconnecting admin.....");
   await admin.disconnect();
   console.log("admin disconected ok (){}() ");
}



start();

