const express = require('express');
const app = express.Router();
const controller = require('../controllers/room.controller');

app.get('/',
    // #swagger.tags = ['Rooms']
    // #swagger.description = 'แสดงห้องทั้งหมด'
    controller.getRooms);

app.get('/q/capacity/:capacity',
    // #swagger.tags = ['Rooms']
    // #swagger.description = 'ค้นหาห้องตามความจุ'
    controller.getRoomsByCapacity);

app.get('/q/capacity/:min/:max',
    // #swagger.tags = ['Rooms']
    // #swagger.description = 'ค้นหาห้องตาม min - max'
    controller.getRoomsByCapacityRange);

app.get('/:id',
    // #swagger.tags = ['Rooms']
    // #swagger.description = 'แสดงห้องตามID'
    controller.getRoomById);

app.post('/',
    // #swagger.tags = ['Rooms']
    // #swagger.description = 'สร้างห้อง'
    controller.createRoom);

app.put('/:id',
    // #swagger.tags = ['Rooms']
    // #swagger.description = 'แก้ไขห้อง'
    controller.updateRoom);

app.delete('/:id',
    // #swagger.tags = ['Rooms']
    // #swagger.description = 'ลบห้อง'
    controller.deleteRoom);

module.exports = app;