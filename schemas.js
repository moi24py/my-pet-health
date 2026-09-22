const { date } = require('joi');
const BaseJoi = require('joi');
const sanitizeHtml = require('sanitize-html');

const extension = (joi) => ({
    type: 'string',
    base: joi.string(),
    messages: {
        'string.escapeHTML': '{{#label}} must not include HTML!'
    },
    rules: {
        escapeHTML: {
            validate(value, helpers) {
                const clean = sanitizeHtml(value, {
                    allowedTags: [],
                    allowedAttributes: {},
                });
                if (clean !== value) return helpers.error('string.escapeHTML', { value })
                return clean;
            }
        }
    }
});

const Joi = BaseJoi.extend(extension)


module.exports.noteSchema = Joi.object({
	note: Joi.object({
		title: Joi.string().min(3).max(40).trim().required().escapeHTML(),
		description: Joi.string().min(3).max(2000).trim().required().escapeHTML(),
		img: Joi.string().allow(null,''),
		date: Joi.date().min('1-1-2018').required(),
		pet_name: Joi.string().required(),
	}).required(),
    deleteImages: Joi.array()
});

module.exports.vetSchema = Joi.object({
	vet: Joi.object({
		name: Joi.string().min(2).max(40).trim().required().escapeHTML(),
        phoneOne: Joi.string().min(6).max(20).trim().required().escapeHTML(),
        phoneTwo: Joi.string().min(6).max(20).trim().allow(null, '').escapeHTML(),
		number: Joi.number().required().min(1).max(99999),
		city: Joi.string().min(2).max(40).trim().required().escapeHTML(),
        street: Joi.string().min(2).max(40).trim().required().escapeHTML(),
        state: Joi.string().min(2).max(40).trim().required().escapeHTML(),
        zip: Joi.number().required().min(1).max(999999),
        email: Joi.string().trim().email().allow(null, '').escapeHTML(),
        primary: Joi.string().allow(null, '').escapeHTML()
	}).required()
});

module.exports.medSchema = Joi.object({
    med: Joi.object({
        name: Joi.string().min(2).max(30).trim().required().escapeHTML(),
        med_type: Joi.string().min(9).max(11).trim().required().escapeHTML(),
        company: Joi.string().min(2).max(30).trim().required().escapeHTML(),
        pet_name: Joi.string().required(),
        bought_date: Joi.date().min('1-1-2018').required(),
        buy_before_date: Joi.date().min('1-1-2018').allow(null, ''),
        description: Joi.string().min(2).max(1000).trim().required().escapeHTML(),
        box_qty: Joi.number().min(0).max(99999).allow(null, ''),
        box_qty_unit: Joi.string().allow(null, ''),
        daily_dosage: Joi.number().min(0).max(99999).allow(null, ''),
        daily_dosage_unit: Joi.string().allow(null, ''),
        unit: Joi.string().allow(null, ''),
        vet_name: Joi.string().min(3).max(40).allow(null, '')
    }).required()
});

module.exports.therapySchema = Joi.object({
    therapy: Joi.object({
        title: Joi.string().min(2).max(40).trim().required().escapeHTML(),
        date_from: Joi.date().min('1-1-2018').required(),
        date_to: Joi.date().min('1-1-2018').required(),
        description: Joi.string().min(2).max(2000).trim().required().escapeHTML(),
        pet_name: Joi.string().required(),
        vet_name: Joi.string().allow(null, '')
    }).required()
});

module.exports.petSchema = Joi.object({
    pet: Joi.object({
        species: Joi.string().min(2).max(30).trim().required().escapeHTML(),
        name: Joi.string().min(2).max(30).trim().required().escapeHTML().lowercase(),
        birthdate: Joi.date().min('1-1-1971').required(),
        microchip: Joi.string().max(50).allow(null, '').trim().escapeHTML(),
        allergy: Joi.string().max(1000).allow(null, ''),
        intollerance: Joi.string().max(1000).trim().allow(null, '').escapeHTML(),
        vax: Joi.date().allow(null, '').min('1-1-1971'),
        age: Joi.string().min(0).max(50).required()
    }).required()
});


module.exports.visitSchema = Joi.object({
    visit: Joi.object({
        title: Joi.string().min(2).max(30).trim().required().escapeHTML(),
        date: Joi.date().min('1-1-2018').required(),
        description: Joi.string().min(2).max(1000).trim().required().escapeHTML(),
        pet_name: Joi.string().min(2).max(30).required(),
        vet_name: Joi.string().min(2).max(40).required()
    }).required()
});