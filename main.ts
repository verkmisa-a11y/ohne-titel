basic.forever(function () {
    motors.motorCommand(MotorCommand.Coast)
    basic.showIcon(IconNames.Heart, 1000000)
})
