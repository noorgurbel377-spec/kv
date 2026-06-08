input.onGesture(Gesture.Shake, function () {
    basic.showNumber(randint(1, 10))
    music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Ringtone), music.PlaybackMode.InBackground)
})
music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Entertainer), music.PlaybackMode.InBackground)
basic.showString("Hello!")
basic.showString("hou are you")
basic.showString("my name is noor")
basic.forever(function () {
    basic.showString("think you")
    basic.showIcon(IconNames.Happy)
})
