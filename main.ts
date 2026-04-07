/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Katherine
 * Created on: Mar 2026
 * This program willl go 4321boom
*/

// Pin 0 with 4 LEDs
const strip = neopixel.create(DigitalPin.P16, 4, NeoPixelMode.RGB)
let count = 0

input.onButtonPressed(Button.A, function () {
    // Start at 4
    count = 4
    
    // While loop to handle the countdown
    while (count >= 0) {
        // Clear previous LEDs
        strip.clear()
        basic.showNumber(count)
        let pixel = 4
        while (pixel < count) {            
            strip.setPixelColor(pixel, neopixel.colors(NeoPixelColors.Red))
            pixel = pixel + 1

        strip.shift(1)
        strip.show()
        basic.pause(1000)
        count = count-1
    }

    // Clear everything once the loop finishes
    strip.clear()
    strip.show()
    basic.clearScreen()
    }
})