import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import { router } from "expo-router";
import Button from "../common/Button";
import FormFooter from "../common/FormFooter";
import BaseCard from "../common/BaseCard";
import { TrashIcon } from "react-native-heroicons/outline";

const RefactoredFormExample = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    router.back();
  };

  const handleDelete = () => {
    // Handle delete logic
  };

  return (
    <View style={styles.container}>
      <BaseCard variant="elevated" padding="large" style={styles.formCard}>
        {/* Form content would go here */}
        <View style={styles.formContent}>{/* Your form fields */}</View>
      </BaseCard>

      <FormFooter
        primaryButton={{
          title: "Save Changes",
          onPress: handleSubmit,
          loading: isSubmitting,
          disabled: isSubmitting,
        }}
        secondaryButton={{
          title: "Cancel",
          onPress: () => router.back(),
        }}
      >
        {/* Additional footer content */}
        <Button
          title="Delete"
          onPress={handleDelete}
          variant="danger"
          size="small"
          icon={<TrashIcon size={16} color="white" />}
          style={styles.deleteButton}
        />
      </FormFooter>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f4ff",
  },
  formCard: {
    margin: 20,
    flex: 1,
  },
  formContent: {
    flex: 1,
  },
  deleteButton: {
    marginBottom: 16,
  },
});

export default RefactoredFormExample;
