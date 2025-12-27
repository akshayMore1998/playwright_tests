import {test} from '@playwright/test'

// test.describe.configure({mode:"parallel"})

test('1st test ',async({page})=>{
    console.log('1st step')
    await page.goto('https://www.google.com/')
})

test('2nst test ',async({page})=>{
    console.log('2ndst step')
   await  page.goto('https://www.amazon.com/')
})

test('3rd test ',async({page})=>{
    console.log('3rd step')
   await  page.goto('https://www.linkedin.com/')
})

test('4th test ',async({page})=>{
    console.log('4thstep')
  await   page.goto('https://www.snapdeal.com/')
})

test('5th test ',async({page})=>{
    console.log('5th step')
  await   page.goto('https://www.redbus.in/')
})