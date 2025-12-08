const Transaction = require('../models/Transaction');
const mongoose = require('mongoose');

function buildQueryFromParams(q) {
  const {
    search,
    regions,
    genders,
    minAge,
    maxAge,
    productCategories,
    tags,
    paymentMethods,
    dateFrom,
    dateTo
  } = q;

  const filter = {};

  if (search) {
    filter.$text = { $search: search };
  }

  if (regions) filter.customerRegion = { $in: Array.isArray(regions) ? regions : regions.split(',') };
  if (genders) filter.gender = { $in: Array.isArray(genders) ? genders : genders.split(',') };
  if (productCategories) filter.productCategory = { $in: Array.isArray(productCategories) ? productCategories : productCategories.split(',') };
  if (paymentMethods) filter.paymentMethod = { $in: Array.isArray(paymentMethods) ? paymentMethods : paymentMethods.split(',') };
  if (tags) {
    const t = Array.isArray(tags) ? tags : tags.split(',');
    filter.tags = { $in: t };
  }

  if (minAge || maxAge) {
    filter.age = {};
    if (minAge) filter.age.$gte = Number(minAge);
    if (maxAge) filter.age.$lte = Number(maxAge);
  }

  if (dateFrom || dateTo) {
    filter.date = {};
    if (dateFrom) filter.date.$gte = new Date(dateFrom);
    if (dateTo) filter.date.$lte = new Date(dateTo);
  }

  return filter;
}

async function queryTransactions(params) {
  const page = Math.max(1, Number(params.page) || 1);
  const pageSize = Math.min(100, Number(params.pageSize) || 10);
  const skip = (page - 1) * pageSize;

  const sortBy = params.sortBy || 'date';
  const sortDir = params.sortDir === 'asc' ? 1 : -1;

  const filter = buildQueryFromParams(params);

  const sortMap = {
    date: { date: -1 },
    quantity: { quantity: sortDir },
    customerName: { customerName: sortDir }
  };

  const sort = sortMap[sortBy] || { date: -1 };

  let projection = {};
  if (filter.$text) {
    projection = { score: { $meta: "textScore" } };

  }

  const [data, total] = await Promise.all([
    Transaction.find(filter, projection).sort(sort).skip(skip).limit(pageSize).lean(),
    Transaction.countDocuments(filter)
  ]);

  return { data, page, pageSize, total };
}

module.exports = { queryTransactions };
