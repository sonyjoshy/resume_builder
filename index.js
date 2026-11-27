
// import json server

const jsonServer = require('json-server')
// create server for resume builder using json server
const rbServer=jsonServer.create()
// enable route to db.json
const router=jsonServer.router('db.json')
// create middleware used by JSON Server
const middleware= jsonServer.defaults()

const PORT=3000

// use middleware
rbServer.use(middleware)

// use router
rbServer.use(router)

//
rbServer.listen(PORT,()=>{
    console.log(`RB-Server started running at PORT:${PORT}...and waiting for client request!!!`);
    
})