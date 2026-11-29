---
title: License Plate Detection
slug: license-plate-detection
date: 2025-11-10
category: Computer Vision
techStack: [OpenCV, YOLO, OCR]
color: "#f59e0b"
githubUrl: ""
demoUrl: ""
featured: true
---

## The problem

Existing open-source ALPR (Automatic License Plate Recognition) systems fail badly under Indian road conditions: regional plate fonts, non-standard spacing, dirty plates, and wide variance in camera angles and lighting. I needed a system that could handle this specific distribution reliably rather than benchmark well on clean US/European datasets.

## My approach

I collected and annotated ~2,400 Indian license plate images sourced from traffic cam footage, then fine-tuned YOLOv8n (nano, for edge deployment) on a custom dataset split 80/10/10. Post-detection, I built an OpenCV preprocessing pipeline — adaptive thresholding, morphological dilation, perspective correction — before passing the cropped plate to Tesseract OCR with a custom `--psm 8` config tuned for single-line plate text.

## Technical highlights

- **Custom YOLO training**: Fine-tuning on 2,400 annotated images (via Roboflow) took ~45 minutes on a T4 GPU in Google Colab. YOLOv8n was chosen over larger variants specifically because inference had to run on a Jetson Nano — larger models exceeded the 8W power envelope and dropped below real-time.
- **Preprocessing pipeline**: Raw detections had ~62% OCR accuracy on dirty/rotated plates. Adding a 4-point perspective transform (finding plate corners via contour approximation) and CLAHE contrast enhancement brought accuracy to ~89% on the test set.
- **TensorRT export**: Exporting the ONNX model to TensorRT FP16 on Jetson Nano took the inference latency from 110ms to 34ms per frame, enabling 30+ FPS at 720p — the target for real-time gate control systems.

## Results

Achieved 89% OCR accuracy on the held-out test set (measured as full plate string match, not character-level). Demonstrated at 30 FPS on a Jetson Nano connected to a USB webcam. The perspective correction step was the single biggest accuracy jump — without it, curved plates from oblique angles were nearly unreadable by Tesseract.

## Reflection

The Achilles heel is still partially occluded plates (mud, stickers). A second classification head to detect and flag "partially occluded" before OCR, rather than just passing bad crops downstream, would reduce the false-read rate significantly. I'd also replace Tesseract with a lightweight CRNN (like SVTR-Tiny) trained on the same plate font corpus — Tesseract's generic character model struggles specifically with the condensed fonts used on Indian high-security plates.
