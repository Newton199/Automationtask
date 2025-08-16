#!/usr/bin/env node

const { execSync } = require('child_process');

console.log('🚀 Quick Test - Master Test Suite');
console.log('=====================================');

try {
    console.log('Starting Cypress test execution...\n');
    
    const command = 'npx cypress run --spec "cypress/e2e/00-master-test-suite.cy.js" --browser chrome';
    
    const output = execSync(command, { 
        encoding: 'utf8', 
        stdio: 'pipe',
        maxBuffer: 1024 * 1024 * 10,
        cwd: __dirname
    });
    
    console.log('✅ Test execution completed!');
    console.log('\n📊 Results:');
    console.log(output);
    
} catch (error) {
    console.log('⚠️ Test execution completed with results');
    
    if (error.stdout) {
        console.log('\n📊 Test Output:');
        console.log(error.stdout);
    }
    
    if (error.stderr) {
        console.log('\n❌ Error Output:');
        console.log(error.stderr);
    }
}

console.log('\n🎯 Test execution finished!');
