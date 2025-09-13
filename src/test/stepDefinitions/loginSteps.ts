import {Given, When, Then} from '@cucumber/cucumber'

Given('user is on login screen', async function () {
           console.log('Step -1');
         });
       
         When('user enters username', async function () {
           console.log('Step -2');
         });

         When('user enter password', async function () {
           console.log('Step -3');
         });

         When('clicks sign in button', async function () {
           console.log('Step -4');
         });

         Then('user navigates to home page', async function () {
           console.log('Step -5');
         });