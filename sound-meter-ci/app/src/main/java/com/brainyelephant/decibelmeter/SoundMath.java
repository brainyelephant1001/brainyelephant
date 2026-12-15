package com.brainyelephant.decibelmeter;

/** Approximate, uncalibrated, audio-amplitude indicator. NOT dB SPL. */
public final class SoundMath {
 private SoundMath() {}
 public static double estimateLevel(double rms,double offset){
  if(!Double.isFinite(rms)||rms<0||!Double.isFinite(offset))return 0;
  return Math.max(0,Math.min(120,20*Math.log10(Math.max(rms,1e-5))+90+offset));
 }
 public static int band(double level){
  return level<50?0:level<80?1:2;
 }
}