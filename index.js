// Package Imports
 const app = require('express')
 
 // Server Setup
 const server = app()
 const PORT = 2006
 const HOSTNAME = '0.0.0.0'
 server.listen(PORT, HOSTNAME,  () => {
    console.log('Server is running in ${HOSTNAME}: ${PORT}')
 })

 // req = request, res = response 
 server.get('/', (req, res) => {
    return res.json({
        Iname: 'Cadano',
        fname: 'Mary Aljane',
        mnitial: 'E'
    })
 })