// ============================================================
//  Local mock "API" — acts like a real estate API response.
//  No subscription / no network needed. Edit freely.
//  Shape mirrors a typical listings API so index.js can read it.
// ============================================================

const PROPERTY_DATA = {
    status: 200,
    data: {
        home_search: {
            results: [
                {
                    property_id: '1001',
                    status: 'for_sale',
                    list_price: 425000,
                    description: { beds: 3, baths: 2, sqft: 1850, type: 'single_family' },
                    location: { address: { line: '4821 Bonham Ave', city: 'Dallas', state_code: 'TX', postal_code: '75223' } },
                    primary_photo: { href: 'https://picsum.photos/seed/house1/600/400' },
                },
                {
                    property_id: '1002',
                    status: 'for_sale',
                    list_price: 689000,
                    description: { beds: 4, baths: 3, sqft: 2640, type: 'single_family' },
                    location: { address: { line: '210 Lakeview Dr', city: 'Dallas', state_code: 'TX', postal_code: '75214' } },
                    primary_photo: { href: 'https://picsum.photos/seed/house2/600/400' },
                },
                {
                    property_id: '1003',
                    status: 'for_rent',
                    list_price: 2150,
                    description: { beds: 2, baths: 2, sqft: 1120, type: 'apartment' },
                    location: { address: { line: '88 Maple Court, Apt 4B', city: 'Dallas', state_code: 'TX', postal_code: '75201' } },
                    primary_photo: { href: 'https://picsum.photos/seed/apt1/600/400' },
                },
                {
                    property_id: '1004',
                    status: 'for_rent',
                    list_price: 1675,
                    description: { beds: 1, baths: 1, sqft: 720, type: 'apartment' },
                    location: { address: { line: '512 Elm St, Unit 9', city: 'Dallas', state_code: 'TX', postal_code: '75202' } },
                    primary_photo: { href: 'https://picsum.photos/seed/apt2/600/400' },
                },
                {
                    property_id: '1005',
                    status: 'for_sale',
                    list_price: 315000,
                    description: { beds: 3, baths: 2, sqft: 1490, type: 'townhome' },
                    location: { address: { line: '76 Cedar Ln', city: 'Plano', state_code: 'TX', postal_code: '75024' } },
                    primary_photo: { href: 'https://picsum.photos/seed/town1/600/400' },
                },
                {
                    property_id: '1006',
                    status: 'for_sale',
                    list_price: 1250000,
                    description: { beds: 5, baths: 4, sqft: 4200, type: 'single_family' },
                    location: { address: { line: '9 Highland Park Cir', city: 'Dallas', state_code: 'TX', postal_code: '75205' } },
                    primary_photo: { href: 'https://picsum.photos/seed/house3/600/400' },
                },
                {
                    property_id: '1007',
                    status: 'for_rent',
                    list_price: 3400,
                    description: { beds: 3, baths: 2, sqft: 1980, type: 'single_family' },
                    location: { address: { line: '143 Riverbend Way', city: 'Austin', state_code: 'TX', postal_code: '78701' } },
                    primary_photo: { href: 'https://picsum.photos/seed/house4/600/400' },
                },
                {
                    property_id: '1008',
                    status: 'for_sale',
                    list_price: 540000,
                    description: { beds: 4, baths: 3, sqft: 2310, type: 'single_family' },
                    location: { address: { line: '67 Sunset Blvd', city: 'Austin', state_code: 'TX', postal_code: '78704' } },
                    primary_photo: { href: 'https://picsum.photos/seed/house5/600/400' },
                },
                {
                    property_id: '1009',
                    status: 'for_rent',
                    list_price: 2600,
                    description: { beds: 2, baths: 2, sqft: 1340, type: 'condo' },
                    location: { address: { line: '300 Congress Ave, Apt 12', city: 'Austin', state_code: 'TX', postal_code: '78701' } },
                    primary_photo: { href: 'https://picsum.photos/seed/condo1/600/400' },
                },
                {
                    property_id: '1010',
                    status: 'for_sale',
                    list_price: 399000,
                    description: { beds: 3, baths: 2, sqft: 1600, type: 'single_family' },
                    location: { address: { line: '21 Willow Creek Rd', city: 'Plano', state_code: 'TX', postal_code: '75093' } },
                    primary_photo: { href: 'https://picsum.photos/seed/house6/600/400' },
                },
                {
                    property_id: '1011',
                    status: 'for_rent',
                    list_price: 1450,
                    description: { beds: 1, baths: 1, sqft: 650, type: 'apartment' },
                    location: { address: { line: '455 Park Row, Unit 2', city: 'Plano', state_code: 'TX', postal_code: '75074' } },
                    primary_photo: { href: 'https://picsum.photos/seed/apt3/600/400' },
                },
                {
                    property_id: '1012',
                    status: 'for_sale',
                    list_price: 775000,
                    description: { beds: 4, baths: 4, sqft: 3050, type: 'single_family' },
                    location: { address: { line: '12 Oakmont Dr', city: 'Austin', state_code: 'TX', postal_code: '78732' } },
                    primary_photo: { href: 'https://picsum.photos/seed/house7/600/400' },
                },
            ],
        },
    },
};
