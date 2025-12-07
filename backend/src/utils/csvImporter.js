const fs = require('fs');
const csv = require('csv-parser');
const mongoose = require('mongoose');
require('dotenv').config();
const Transaction = require('../models/Transaction');

const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/retailsales';

async function main() {
  await mongoose.connect(MONGO, {});

  const file = process.argv[2];
  if (!file) {
    console.error('Provide CSV file path');
    process.exit(1);
  }

  const BATCH_SIZE = 5000;
  let batch = [];
  let totalImported = 0;

  const stream = fs.createReadStream(file).pipe(csv({ separator: ',', mapValues: ({ header, index, value }) => value?.trim() }));

  try {
    for await (const data of stream) {
      const doc = {
        transactionId: Number(data['Transaction ID'] || data['TransactionID'] || data['Transaction']),
        date: new Date(data['Date'] || data['Transaction Date']),
        customerId: data['Customer ID'],
        customerName: data['Customer Name'],
        phoneNumber: String(data['Phone Number']),
        gender: data['Gender'],
        age: Number(data['Age']) || null,
        customerRegion: data['Customer Region'],
        customerType: data['Customer Type'],
        productId: data['Product ID'],
        productName: data['Product Name'],
        brand: data['Brand'],
        productCategory: data['Product Category'],
        tags: data['Tags'] ? data['Tags'].split(',').map(t => t.trim()) : [],
        quantity: Number(data['Quantity']) || 0,
        pricePerUnit: Number(data['Price per Unit']) || 0,
        discountPercentage: Number(data['Discount Percentage']) || 0,
        totalAmount: Number(data['Total Amount']) || 0,
        finalAmount: Number(data['Final Amount']) || 0,
        paymentMethod: data['Payment Method'],
        orderStatus: data['Order Status'],
        deliveryType: data['Delivery Type'],
        storeId: data['Store ID'],
        storeLocation: data['Store Location'],
        salespersonId: data['Salesperson ID'],
        employeeName: data['Employee Name']
      };

      batch.push(doc);

      if (batch.length >= BATCH_SIZE) {
        await Transaction.insertMany(batch, { ordered: false });
        totalImported += batch.length;
        process.stdout.write(`\rImported ${totalImported} records...`);
        batch = [];
      }
    }

    if (batch.length > 0) {
      await Transaction.insertMany(batch, { ordered: false });
      totalImported += batch.length;
    }

    console.log(`\nDone! Total imported: ${totalImported}`);

  } catch (err) {
    console.error('\nImport error:', err);
  } finally {
    mongoose.disconnect();
  }
}

main().catch(console.error);
