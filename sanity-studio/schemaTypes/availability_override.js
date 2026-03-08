export default {
    name: 'availability_override',
    title: 'One-Time Availability',
    type: 'document',
    fields: [
        { name: 'date', type: 'date', title: 'Specific Date' },
        { name: 'slots', type: 'array', title: 'Available Slots', of: [{ type: 'string' }] }
    ]
}
