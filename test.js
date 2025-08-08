const { createWorker } = require('tesseract.js');
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

console.log('🧪 Testing AI Image Analysis & OCR Application...\n');

async function testDependencies() {
    const tests = [
        { name: 'Tesseract.js', test: testTesseract },
        { name: 'Sharp Image Processing', test: testSharp }
    ];

    let passed = 0;
    let failed = 0;

    for (const test of tests) {
        try {
            console.log(`Testing ${test.name}...`);
            await test.test();
            console.log(`✅ ${test.name} - PASSED\n`);
            passed++;
        } catch (error) {
            console.log(`❌ ${test.name} - FAILED: ${error.message}\n`);
            failed++;
        }
    }

    console.log(`\n📊 Test Results:`);
    console.log(`✅ Passed: ${passed}`);
    console.log(`❌ Failed: ${failed}`);
    console.log(`📈 Success Rate: ${Math.round((passed / (passed + failed)) * 100)}%`);

    if (failed === 0) {
        console.log('\n🎉 All tests passed! The application is ready to run.');
        console.log('Run "npm start" to start the server.');
    } else {
        console.log('\n⚠️  Some tests failed. Please check the error messages above.');
        process.exit(1);
    }
}

async function testTesseract() {
    console.log('  - Creating Tesseract worker...');
    const worker = await createWorker('eng');
    
    console.log('  - Worker ready.');
    console.log('  - Terminating worker...');
    await worker.terminate();
}



async function testSharp() {
    console.log('  - Testing Sharp image processing...');
    
    // Create a simple test image
    const testImagePath = path.join(__dirname, 'test-image.png');
    
    try {
        // Create a 100x100 red image
        await sharp({
            create: {
                width: 100,
                height: 100,
                channels: 3,
                background: { r: 255, g: 0, b: 0 }
            }
        })
        .png()
        .toFile(testImagePath);
        
        console.log('  - Reading image metadata...');
        const metadata = await sharp(testImagePath).metadata();
        
        if (metadata.width !== 100 || metadata.height !== 100) {
            throw new Error('Image dimensions incorrect');
        }
        
        // Clean up
        fs.unlinkSync(testImagePath);
        
    } catch (error) {
        // Clean up if file exists
        if (fs.existsSync(testImagePath)) {
            fs.unlinkSync(testImagePath);
        }
        throw error;
    }
}

// Run tests
testDependencies().catch(error => {
    console.error('Test suite failed:', error);
    process.exit(1);
});
