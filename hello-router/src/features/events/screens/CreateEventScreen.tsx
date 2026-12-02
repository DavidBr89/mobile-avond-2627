import { View, Text, TextInput, Pressable, Switch } from "react-native";
import React, { useRef } from "react";

import { Controller, useForm } from "react-hook-form";
import Slider from "@react-native-community/slider";
import { Picker } from "@react-native-picker/picker";
import {
  CreateEventInput,
  CreateEventOutput,
  createEventSchema,
} from "../schemas/events";
import { zodResolver } from "@hookform/resolvers/zod";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";

const CreateEventScreen = () => {
  const { control, handleSubmit, formState } = useForm<
    CreateEventInput,
    unknown,
    CreateEventOutput
  >({
    defaultValues: {
      title: "",
      email: "",
      capacityInput: "",
      isPublic: true,
      capacity: 100,
      category: "music",
    },
    resolver: zodResolver(createEventSchema),
    mode: "onBlur",
  });

  const onSubmit = (data: CreateEventOutput) => {
    // POST request naar uw backend
    console.log(data);
  };

  //   Stap 1: Referentie aanmaken
  const inputRef = useRef<TextInput>(null);

  return (
    <KeyboardAwareScrollView bottomOffset={30} className="p-4">
      <Controller
        control={control}
        name="title"
        render={({ field, fieldState }) => (
          <>
            <TextInput
              autoCorrect={false}
              className="border px-4 py-2 rounded-lg"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              placeholder="Titel van het event"
              returnKeyType="next"
              onSubmitEditing={() => {
                if (inputRef.current !== null) {
                  inputRef.current.focus();
                }
              }}
            />
            <Text>{fieldState.error?.message}</Text>
          </>
        )}
      />
      <Controller
        control={control}
        name="email"
        render={({ field, fieldState }) => (
          <>
            <TextInput
              ref={inputRef}
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
              keyboardType="email-address"
              className="border px-4 py-2 rounded-lg my-4"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              placeholder="Emailadres"
            />
            {fieldState.error !== undefined && (
              <Text>{fieldState.error.message}</Text>
            )}
          </>
        )}
      />
      <Controller
        control={control}
        name="capacityInput"
        render={({ field }) => (
          <TextInput
            className="border px-4 py-2 rounded-lg my-4"
            keyboardType="number-pad"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            placeholder="Capaciteit (Invoer)"
          />
        )}
      />
      <Controller
        control={control}
        name="capacityInput"
        render={({ field }) => (
          <TextInput
            className="border px-4 py-2 rounded-lg my-4"
            keyboardType="number-pad"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            placeholder="Capaciteit (Invoer)"
          />
        )}
      />
      <Controller
        control={control}
        name="capacityInput"
        render={({ field }) => (
          <TextInput
            className="border px-4 py-2 rounded-lg my-4"
            keyboardType="number-pad"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            placeholder="Capaciteit (Invoer)"
          />
        )}
      />
      <Controller
        control={control}
        name="capacityInput"
        render={({ field }) => (
          <TextInput
            className="border px-4 py-2 rounded-lg my-4"
            keyboardType="number-pad"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            placeholder="Capaciteit (Invoer)"
          />
        )}
      />
      <Controller
        control={control}
        name="capacityInput"
        render={({ field }) => (
          <TextInput
            className="border px-4 py-2 rounded-lg my-4"
            keyboardType="number-pad"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            placeholder="Capaciteit (Invoer)"
          />
        )}
      />
      <Controller
        control={control}
        name="capacityInput"
        render={({ field }) => (
          <TextInput
            className="border px-4 py-2 rounded-lg my-4"
            keyboardType="number-pad"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            placeholder="Capaciteit (Invoer)"
          />
        )}
      />
      <Controller
        control={control}
        name="capacityInput"
        render={({ field }) => (
          <TextInput
            className="border px-4 py-2 rounded-lg my-4"
            keyboardType="number-pad"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            placeholder="Capaciteit (Invoer)"
          />
        )}
      />
      <Controller
        control={control}
        name="capacityInput"
        render={({ field }) => (
          <TextInput
            className="border px-4 py-2 rounded-lg my-4"
            keyboardType="number-pad"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            placeholder="Capaciteit (Invoer)"
          />
        )}
      />
      <Controller
        control={control}
        name="capacityInput"
        render={({ field }) => (
          <TextInput
            className="border px-4 py-2 rounded-lg my-4"
            keyboardType="number-pad"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            placeholder="Capaciteit (Invoer)"
          />
        )}
      />
      <Controller
        control={control}
        name="capacityInput"
        render={({ field }) => (
          <TextInput
            className="border px-4 py-2 rounded-lg my-4"
            keyboardType="number-pad"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            placeholder="Capaciteit (Invoer)"
          />
        )}
      />
      <Controller
        control={control}
        name="capacityInput"
        render={({ field }) => (
          <TextInput
            className="border px-4 py-2 rounded-lg my-4"
            keyboardType="number-pad"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            placeholder="Capaciteit (Invoer)"
          />
        )}
      />
      <Controller
        control={control}
        name="capacityInput"
        render={({ field }) => (
          <TextInput
            className="border px-4 py-2 rounded-lg my-4"
            keyboardType="number-pad"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            placeholder="Capaciteit (Invoer)"
          />
        )}
      />
      <Controller
        control={control}
        name="capacityInput"
        render={({ field }) => (
          <TextInput
            className="border px-4 py-2 rounded-lg my-4"
            keyboardType="number-pad"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            placeholder="Capaciteit (Invoer)"
          />
        )}
      />
      <Controller
        control={control}
        name="capacityInput"
        render={({ field }) => (
          <TextInput
            className="border px-4 py-2 rounded-lg my-4"
            keyboardType="number-pad"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            placeholder="Capaciteit (Invoer)"
          />
        )}
      />
      <Controller
        control={control}
        name="isPublic"
        render={({ field }) => (
          <View className="flex flex-row justify-between items-center my-4">
            <Text>Publiek event?</Text>
            <Switch value={field.value} onValueChange={field.onChange} />
          </View>
        )}
      />
      <Controller
        control={control}
        name="capacity"
        render={({ field }) => (
          <View className="flex flex-row items-center gap-4">
            <Text>0</Text>
            <Slider
              style={{ flexGrow: 1 }}
              step={100}
              minimumValue={0}
              maximumValue={1000}
              value={field.value}
              onValueChange={field.onChange}
            />
            <Text>1000</Text>
          </View>
        )}
      />
      <Controller
        control={control}
        name="category"
        render={({ field }) => (
          <Picker selectedValue={field.value} onValueChange={field.onChange}>
            <Picker.Item label="Sport" value="sport" />
            <Picker.Item label="Muziek" value="music" />
            <Picker.Item label="Film" value="movie" />
          </Picker>
        )}
      />
      <Pressable
        disabled={!formState.isValid}
        onPress={handleSubmit(onSubmit)}
        className="bg-red-900 px-4 py-2 rounded-lg my-4">
        <Text className="text-white text-center">Maak event aan</Text>
      </Pressable>
    </KeyboardAwareScrollView>
  );
};

export default CreateEventScreen;
