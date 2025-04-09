package com.ainotesapp.detectobject;

import android.graphics.Rect;
import android.net.Uri;
import android.util.Log;

import androidx.annotation.NonNull;

import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.google.mlkit.vision.common.InputImage;
import com.google.mlkit.vision.objects.DetectedObject;
import com.google.mlkit.vision.objects.ObjectDetection;
import com.google.mlkit.vision.objects.ObjectDetector;
import com.google.mlkit.vision.objects.defaults.ObjectDetectorOptions;

import java.io.IOException;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.bridge.Arguments;

import java.util.List;
import java.util.Map;

public class ObjectDetectionModule extends ReactContextBaseJavaModule {
    private static final String TAG = "ObjectDetectionModule";

    public ObjectDetectionModule(ReactApplicationContext reactContext) {
        super(reactContext);
    }

    @NonNull
    @Override
    public String getName() {
        return "ObjectDetection";
    }

    @ReactMethod
    public void detectObjectSize(String imagePath, Promise promise) {
        try {
            InputImage image = InputImage.fromFilePath(getReactApplicationContext(), Uri.parse(imagePath));
            ObjectDetectorOptions options =
                    new ObjectDetectorOptions.Builder()
                            .setDetectorMode(ObjectDetectorOptions.SINGLE_IMAGE_MODE)
                            .enableMultipleObjects()
                            .build();

            ObjectDetector objectDetector = ObjectDetection.getClient(options);

            objectDetector.process(image)
                .addOnSuccessListener(detectedObjects -> {
                    if (!detectedObjects.isEmpty()) {
                        DetectedObject detectedObject = detectedObjects.get(0); // Get first detected object
                        Rect boundingBox = detectedObject.getBoundingBox();

                        // Convert to WritableMap
                        WritableMap result = Arguments.createMap();
                        result.putInt("width", boundingBox.width());
                        result.putInt("height", boundingBox.height());

                        promise.resolve(result);
                    } else {
                        promise.reject("NO_OBJECT_DETECTED", "No objects detected in the image.");
                    }
                })
                .addOnFailureListener(e -> {
                    Log.e(TAG, "Object detection failed", e);
                    promise.reject("OBJECT_DETECTION_ERROR", e);
                });
        } catch (IOException e) {
            promise.reject("INVALID_IMAGE_PATH", e);
        }
    }
}