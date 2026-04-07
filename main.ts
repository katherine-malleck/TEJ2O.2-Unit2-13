/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Katherine
 * Created on: Mar 2026
 * This program willl go 4321boom
*/

// Initialize the Neopixel strip on Pin 0 with 4 LEDs
const strip = neopixel.create(DigitalPin.P0, 4, NeoPixelMode.RGB)
let count = 0

input.onButtonPressed(Button.A, function () {
    // Start at 4
    count = 4

    // While loop to handle the countdown
    while (count >= 0) {
        // Clear previous LEDs
        strip.clear()

        // Show the current count on the Micro:bit screen
        basic.showNumber(count)

        // Light up the number of pixels equal to the current count
        // We use a range from index 0 to the current 'count'
        strip.showBarGraph(count, 4)

        // Wait 1 second between numbers
        basic.pause(1000)

        // Decrease the count
        count -= 1
    }

    // Clear everything once the loop finishes
    strip.clear()
    strip.show()
    basic.clearScreen()
})
