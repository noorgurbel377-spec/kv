def on_gesture_shake():
    basic.show_number(randint(1, 10))
input.on_gesture(Gesture.SHAKE, on_gesture_shake)

basic.show_string("Hello!")
basic.show_string("hou are you")
basic.show_string("my name is noor")