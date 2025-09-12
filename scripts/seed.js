import { sequelize } from '../config/database.js';
import PricelistItem from '../models/PricelistItem.js';
import TermsContent from '../models/TermsContent.js';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const seedData = async () => {
    try {
        console.log('🌱 Starting database seeding...');

        // Test database connection
        await sequelize.authenticate();
        console.log('✅ Database connection established');

        // Sync database (create tables if not exist)
        await sequelize.sync({ force: false });
        console.log('✅ Database synchronized');

        // Check if data already exists
        const existingPricelist = await PricelistItem.count();
        const existingTerms = await TermsContent.count();

        if (existingPricelist > 0 || existingTerms > 0) {
            console.log('⚠️  Data already exists. Skipping seed...');
            console.log(`   - Pricelist items: ${existingPricelist}`);
            console.log(`   - Terms content: ${existingTerms}`);
            return;
        }

        // Seed Terms Content
        console.log('📝 Seeding Terms Content...');
        const termsData = [
            {
                section: 'introduction',
                title_en: 'Terms and Conditions',
                title_sv: 'Villkor',
                content_en: 'Welcome to 123fakturera. These terms and conditions outline the rules and regulations for the use of our service.',
                content_sv: 'Välkommen till 123fakturera. Dessa villkor beskriver reglerna och bestämmelserna för användning av vår tjänst.',
                order: 1
            },
            {
                section: 'privacy',
                title_en: 'Privacy Policy',
                title_sv: 'Integritetspolicy',
                content_en: 'We respect your privacy and are committed to protecting your personal data. This privacy policy explains how we collect, use, and protect your information.',
                content_sv: 'Vi respekterar din integritet och är engagerade i att skydda dina personuppgifter. Denna integritetspolicy förklarar hur vi samlar in, använder och skyddar din information.',
                order: 2
            },
            {
                section: 'cookies',
                title_en: 'Cookie Policy',
                title_sv: 'Cookie-policy',
                content_en: 'We use cookies to enhance your browsing experience, analyze site traffic, and personalize content. By continuing to use our site, you consent to our use of cookies.',
                content_sv: 'Vi använder cookies för att förbättra din surfupplevelse, analysera webbtrafik och personalisera innehåll. Genom att fortsätta använda vår webbplats samtycker du till vår användning av cookies.',
                order: 3
            },
            {
                section: 'liability',
                title_en: 'Limitation of Liability',
                title_sv: 'Ansvarsbegränsning',
                content_en: 'To the maximum extent permitted by law, 123fakturera shall not be liable for any indirect, incidental, special, consequential, or punitive damages.',
                content_sv: 'I den utsträckning som lagen tillåter ska 123fakturera inte vara ansvarig för indirekta, tillfälliga, särskilda, följdskador eller straffskador.',
                order: 4
            }
        ];

        await TermsContent.bulkCreate(termsData);
        console.log(`✅ Created ${termsData.length} terms content entries`);

        // Seed Pricelist Items
        console.log('💰 Seeding Pricelist Items...');
        const pricelistData = [
            {
                article_no: 'INV-001',
                product_service: 'Basic Invoice Service',
                description: 'Standard invoice creation and management',
                in_price: 50.00,
                price: 75.00,
                vat: 25.00,
                unit: 'per month',
                in_stock: 999,
                category: 'Invoicing',
                sort_order: 1
            },
            {
                article_no: 'INV-002',
                product_service: 'Premium Invoice Service',
                description: 'Advanced invoice features with analytics',
                in_price: 100.00,
                price: 150.00,
                vat: 25.00,
                unit: 'per month',
                in_stock: 999,
                category: 'Invoicing',
                sort_order: 2
            },
            {
                article_no: 'TAX-001',
                product_service: 'Tax Calculation',
                description: 'Automatic tax calculation and reporting',
                in_price: 25.00,
                price: 40.00,
                vat: 25.00,
                unit: 'per month',
                in_stock: 999,
                category: 'Tax Services',
                sort_order: 3
            },
            {
                article_no: 'REP-001',
                product_service: 'Financial Reports',
                description: 'Comprehensive financial reporting suite',
                in_price: 75.00,
                price: 120.00,
                vat: 25.00,
                unit: 'per month',
                in_stock: 999,
                category: 'Reporting',
                sort_order: 4
            },
            {
                article_no: 'CUS-001',
                product_service: 'Customer Management',
                description: 'Customer database and relationship management',
                in_price: 30.00,
                price: 50.00,
                vat: 25.00,
                unit: 'per month',
                in_stock: 999,
                category: 'CRM',
                sort_order: 5
            },
            {
                article_no: 'INT-001',
                product_service: 'Bank Integration',
                description: 'Connect with major Swedish banks',
                in_price: 100.00,
                price: 180.00,
                vat: 25.00,
                unit: 'per month',
                in_stock: 999,
                category: 'Integrations',
                sort_order: 6
            },
            {
                article_no: 'API-001',
                product_service: 'API Access',
                description: 'RESTful API for custom integrations',
                in_price: 50.00,
                price: 90.00,
                vat: 25.00,
                unit: 'per month',
                in_stock: 999,
                category: 'API',
                sort_order: 7
            },
            {
                article_no: 'SUP-001',
                product_service: 'Priority Support',
                description: '24/7 priority customer support',
                in_price: 200.00,
                price: 350.00,
                vat: 25.00,
                unit: 'per month',
                in_stock: 999,
                category: 'Support',
                sort_order: 8
            },
            {
                article_no: 'SEC-001',
                product_service: 'Advanced Security',
                description: 'Enhanced security features and compliance',
                in_price: 80.00,
                price: 140.00,
                vat: 25.00,
                unit: 'per month',
                in_stock: 999,
                category: 'Security',
                sort_order: 9
            },
            {
                article_no: 'MIG-001',
                product_service: 'Data Migration',
                description: 'Assisted migration from other systems',
                in_price: 500.00,
                price: 800.00,
                vat: 25.00,
                unit: 'one-time',
                in_stock: 10,
                category: 'Migration',
                sort_order: 10
            },
            {
                article_no: 'TRA-001',
                product_service: 'User Training',
                description: 'Comprehensive user training sessions',
                in_price: 150.00,
                price: 250.00,
                vat: 25.00,
                unit: 'per session',
                in_stock: 50,
                category: 'Training',
                sort_order: 11
            },
            {
                article_no: 'CUS-002',
                product_service: 'Custom Development',
                description: 'Bespoke feature development',
                in_price: 200.00,
                price: 350.00,
                vat: 25.00,
                unit: 'per hour',
                in_stock: 999,
                category: 'Development',
                sort_order: 12
            },
            {
                article_no: 'BAC-001',
                product_service: 'Automated Backup',
                description: 'Daily automated data backup',
                in_price: 20.00,
                price: 35.00,
                vat: 25.00,
                unit: 'per month',
                in_stock: 999,
                category: 'Backup',
                sort_order: 13
            },
            {
                article_no: 'MON-001',
                product_service: 'System Monitoring',
                description: '24/7 system health monitoring',
                in_price: 60.00,
                price: 100.00,
                vat: 25.00,
                unit: 'per month',
                in_stock: 999,
                category: 'Monitoring',
                sort_order: 14
            },
            {
                article_no: 'UPD-001',
                product_service: 'Software Updates',
                description: 'Regular software updates and patches',
                in_price: 0.00,
                price: 0.00,
                vat: 25.00,
                unit: 'included',
                in_stock: 999,
                category: 'Maintenance',
                sort_order: 15
            },
            {
                article_no: 'SSL-001',
                product_service: 'SSL Certificate',
                description: 'Secure SSL certificate management',
                in_price: 30.00,
                price: 50.00,
                vat: 25.00,
                unit: 'per year',
                in_stock: 999,
                category: 'Security',
                sort_order: 16
            },
            {
                article_no: 'EXP-001',
                product_service: 'Export Tools',
                description: 'Data export in multiple formats',
                in_price: 40.00,
                price: 70.00,
                vat: 25.00,
                unit: 'per month',
                in_stock: 999,
                category: 'Tools',
                sort_order: 17
            },
            {
                article_no: 'IMP-001',
                product_service: 'Import Tools',
                description: 'Bulk data import capabilities',
                in_price: 40.00,
                price: 70.00,
                vat: 25.00,
                unit: 'per month',
                in_stock: 999,
                category: 'Tools',
                sort_order: 18
            },
            {
                article_no: 'NOT-001',
                product_service: 'Email Notifications',
                description: 'Automated email notifications',
                in_price: 15.00,
                price: 25.00,
                vat: 25.00,
                unit: 'per month',
                in_stock: 999,
                category: 'Notifications',
                sort_order: 19
            },
            {
                article_no: 'MOB-001',
                product_service: 'Mobile App Access',
                description: 'Full mobile application access',
                in_price: 0.00,
                price: 0.00,
                vat: 25.00,
                unit: 'included',
                in_stock: 999,
                category: 'Mobile',
                sort_order: 20
            }
        ];

        await PricelistItem.bulkCreate(pricelistData);
        console.log(`✅ Created ${pricelistData.length} pricelist items`);

        console.log('🎉 Database seeding completed successfully!');
        console.log('\n📊 Summary:');
        console.log(`   - Terms content: ${termsData.length} entries`);
        console.log(`   - Pricelist items: ${pricelistData.length} entries`);

    } catch (error) {
        console.error('❌ Error during seeding:', error);
        process.exit(1);
    } finally {
        await sequelize.close();
        console.log('🔌 Database connection closed');
    }
};

// Run the seed function
seedData();
