let nb = 0
input.onPinPressed(TouchPin.P0, function () {
    if (nb % 2 == 0) {
        basic.showIcon(IconNames.Yes)
    } else {
        basic.showIcon(IconNames.No)
    }
})
input.onButtonPressed(Button.A, function () {
    nb = randint(0, 10)
    basic.showNumber(nb)
})
input.onPinPressed(TouchPin.P1, function () {
    if (nb % 2 != 0) {
        basic.showIcon(IconNames.Yes)
    } else {
        basic.showIcon(IconNames.No)
    }
})
