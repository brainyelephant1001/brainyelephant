import com.brainyelephant.decibelmeter.SoundMath;
public class SoundMathTest {
 static void expect(boolean condition,String name){
  if(!condition)throw new AssertionError(name);
 }
 public static void main(String[] args){
  expect(SoundMath.estimateLevel(0,0)==0,"silence clamp");
  expect(Math.abs(SoundMath.estimateLevel(1,0)-90)<1e-9,"full-scale calculation");
  expect(Math.abs(SoundMath.estimateLevel(0.1,0)-70)<1e-9,"amplitude calculation");
  expect(Math.abs(SoundMath.estimateLevel(0.1,5)-75)<1e-9,"offset calculation");
  expect(SoundMath.estimateLevel(1,40)==120,"upper bound");
  expect(SoundMath.estimateLevel(Double.NaN,0)==0,"invalid value");
  expect(SoundMath.band(49.9)==0,"quiet");
  expect(SoundMath.band(50)==1,"moderate boundary");
  expect(SoundMath.band(79.9)==1,"moderate");
  expect(SoundMath.band(80)==2,"loud boundary");
  System.out.println("SoundMath checks passed.");
 }
}