const { Invoice, Patient } = require('../models');

const getAllInvoices = async (req, res, next) => {
  try {
    const invoices = await Invoice.findAll({
      include: [{ model: Patient, as: 'patient' }]
    });
    res.json({
      status: 'success',
      data: { invoices },
    });
  } catch (error) {
    next(error);
  }
};

const createInvoice = async (req, res, next) => {
  try {
    const { patient_custom_id, amount, status, payment_method } = req.body;
    
    // Find patient by their display ID (MC-PAT-...)
    const patient = await Patient.findOne({ where: { patient_id: patient_custom_id } });
    if (!patient) {
      res.status(404);
      throw new Error('Patient not found');
    }

    const invoice_number = `INV-${Math.floor(10000 + Math.random() * 90000)}`;
    
    const invoice = await Invoice.create({
      invoice_number,
      patient_id: patient.id,
      amount,
      status,
      payment_method
    });

    res.status(201).json({
      status: 'success',
      data: { invoice },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllInvoices,
  createInvoice,
};
