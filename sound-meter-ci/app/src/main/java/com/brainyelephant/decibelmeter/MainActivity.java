package com.brainyelephant.decibelmeter;
import android.Manifest;
import android.content.Intent;
import android.net.Uri;
import java.io.OutputStream;
import java.io.OutputStreamWriter;
import java.nio.charset.StandardCharsets;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.TimeZone;
import android.app.Activity;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import android.content.pm.PackageManager;
import android.graphics.*;
import android.media.*;
import android.os.*;
import android.view.*;
import android.widget.*;
import com.google.android.gms.ads.*;
import com.google.android.ump.*;
import java.util.Locale;
import java.util.Arrays;
import java.util.concurrent.atomic.AtomicBoolean;

public class MainActivity extends Activity {
 static final int WHITE=0xfffafafa,BLACK=0xff101010,GREEN=0xff16d34e,AMBER=0xffffc329,RED=0xfff23434;
 final Handler ui=new Handler(Looper.getMainLooper()); final AtomicBoolean running=new AtomicBoolean(false);
 volatile AudioRecord audio; Thread worker; TextView number,condition,summary,offsetText; Button start;
 static final int EXPORT_FILE_REQUEST=2405;
 final ArrayList<String> measurementRows=new ArrayList<>();
 Gauge gauge; Plot plot; AdView ad; Button privacyButton; ConsentInformation consentInfo; boolean adsRequested=false; double offset=0,min=999,max=0,sum=0;long count=0;
 int dp(float n){return (int)(n*getResources().getDisplayMetrics().density+.5f);}
 TextView text(String s,int size){TextView v=new TextView(this);v.setText(s);v.setTextColor(WHITE);v.setTextSize(size);v.setGravity(Gravity.CENTER);return v;}
 LinearLayout vertical(){LinearLayout v=new LinearLayout(this);v.setOrientation(1);return v;}
 Button button(String s){Button b=new Button(this);b.setText(s);b.setTextColor(BLACK);b.setTypeface(Typeface.SERIF,Typeface.BOLD);b.setBackgroundTintList(android.content.res.ColorStateList.valueOf(WHITE));return b;}
 @Override public void onCreate(Bundle b){super.onCreate(b);offset=getPreferences(0).getFloat("offset",0);construct();
  consentInfo=UserMessagingPlatform.getConsentInformation(this);
  ConsentRequestParameters params=new ConsentRequestParameters.Builder().build();
  consentInfo.requestConsentInfoUpdate(this,params,()->{
   updatePrivacyButton();
   UserMessagingPlatform.loadAndShowConsentFormIfRequired(this,error->{
    updatePrivacyButton();loadAdsIfAllowed();
   });
  },error->{updatePrivacyButton();loadAdsIfAllowed();});
 }
 void construct(){
  LinearLayout root=vertical();root.setBackgroundColor(BLACK);WindowCompat.enableEdgeToEdge(getWindow());
        WindowCompat.getInsetsController(getWindow(), root).setAppearanceLightStatusBars(false);
        WindowCompat.getInsetsController(getWindow(), root).setAppearanceLightNavigationBars(false);
        ViewCompat.setOnApplyWindowInsetsListener(root, (view, insets) -> {
            androidx.core.graphics.Insets safe = insets.getInsets(
                WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout()
                | WindowInsetsCompat.Type.ime());
            view.setPadding(safe.left, safe.top, safe.right, safe.bottom);
            return WindowInsetsCompat.CONSUMED;
        });
        setContentView(root);
  ScrollView sc=new ScrollView(this);sc.setFillViewport(true);root.addView(sc,new LinearLayout.LayoutParams(-1,0,1));
  LinearLayout body=vertical();body.setPadding(dp(14),dp(10),dp(14),dp(10));sc.addView(body);
  LinearLayout head=new LinearLayout(this);head.setGravity(Gravity.CENTER_VERTICAL);
  head.addView(new Brand(),new LinearLayout.LayoutParams(dp(66),dp(66)));
  TextView brand=text("BRAINY ELEPHANT\nSOUND METER",23);brand.setTypeface(Typeface.SERIF,Typeface.BOLD);
  head.addView(brand,new LinearLayout.LayoutParams(0,dp(68),1));body.addView(head);
  TextView subtitle=text("LIVE SOUND LEVEL · ESTIMATE",12);body.addView(subtitle);
  gauge=new Gauge();body.addView(gauge,new LinearLayout.LayoutParams(-1,dp(235)));
  number=text("--.- dB",56);number.setTypeface(Typeface.SERIF,Typeface.BOLD);body.addView(number);
  condition=text("TAP START TO MEASURE",14);condition.setTypeface(Typeface.SERIF,Typeface.BOLD);body.addView(condition);
  summary=text("MIN --.-       AVG --.-       MAX --.-",13);summary.setTypeface(Typeface.SERIF,Typeface.BOLD);
  body.addView(summary,new LinearLayout.LayoutParams(-1,dp(55)));
  plot=new Plot();body.addView(plot,new LinearLayout.LayoutParams(-1,dp(165)));
  LinearLayout row=new LinearLayout(this);start=button("START");Button reset=button("RESET");
  row.addView(start,new LinearLayout.LayoutParams(0,dp(56),1));row.addView(reset,new LinearLayout.LayoutParams(0,dp(56),1));body.addView(row);
  Button export=button("EXPORT RESULT (CSV)");body.addView(export,new LinearLayout.LayoutParams(-1,dp(54)));
  export.setOnClickListener(v->exportResult());
  start.setOnClickListener(v->{if(running.get())stop();else requestMic();});reset.setOnClickListener(v->reset());
  TextView label=text("MICROPHONE CALIBRATION",14);label.setTypeface(Typeface.SERIF,Typeface.BOLD);body.addView(label);
  LinearLayout cal=new LinearLayout(this);Button minus=button("−"),plus=button("+");
  offsetText=text("",17);cal.addView(minus,new LinearLayout.LayoutParams(dp(56),dp(50)));
  cal.addView(offsetText,new LinearLayout.LayoutParams(0,dp(50),1));cal.addView(plus,new LinearLayout.LayoutParams(dp(56),dp(50)));
  body.addView(cal);showOffset();minus.setOnClickListener(v->adjust(-1));plus.setOnClickListener(v->adjust(1));
  privacyButton=button("PRIVACY OPTIONS");privacyButton.setVisibility(View.GONE);body.addView(privacyButton);
  privacyButton.setOnClickListener(v->UserMessagingPlatform.showPrivacyOptionsForm(this,error->{
   if(ad!=null){((FrameLayout)findViewById(6203)).removeView(ad);ad.destroy();ad=null;adsRequested=false;}
   updatePrivacyButton();loadAdsIfAllowed();
  }));
  TextView warning=text("Indicative dB estimate only. A phone microphone is not a calibrated sound-level instrument. Colours are illustrative, not safety limits. Audio is processed locally and never saved.",12);
  warning.setPadding(dp(5),dp(8),dp(5),dp(8));body.addView(warning);
  FrameLayout holder=new FrameLayout(this);holder.setId(6203);holder.setBackgroundColor(WHITE);
  root.addView(holder,new LinearLayout.LayoutParams(-1,dp(52)));
 }
 void updatePrivacyButton(){
  privacyButton.setVisibility(consentInfo.getPrivacyOptionsRequirementStatus()
   ==ConsentInformation.PrivacyOptionsRequirementStatus.REQUIRED?View.VISIBLE:View.GONE);
 }
 void loadAdsIfAllowed(){
  if(isDestroyed()||isFinishing()||adsRequested||!consentInfo.canRequestAds())return;
  adsRequested=true;
  MobileAds.initialize(this,unused->{});
  ad=new AdView(this);
  ad.setAdSize(AdSize.BANNER);
  ad.setAdUnitId(getString(R.string.banner_unit));
  ((FrameLayout)findViewById(6203)).addView(ad,new FrameLayout.LayoutParams(-2,-2,Gravity.CENTER));
  ad.loadAd(new AdRequest.Builder().build());
 }
 void adjust(int n){offset=Math.max(-40,Math.min(40,offset+n));getPreferences(0).edit().putFloat("offset",(float)offset).apply();showOffset();}
 void showOffset(){offsetText.setText(String.format(Locale.UK,"%+.0f dB",offset));}
 void reset(){min=999;max=0;sum=0;count=0;measurementRows.clear();plot.reset();summary.setText("MIN --.-       AVG --.-       MAX --.-");
  if(!running.get()){number.setText("--.- dB");number.setTextColor(WHITE);gauge.level=-1;gauge.invalidate();
    condition.setText("TAP START TO MEASURE");condition.setTextColor(WHITE);
  }}
 void requestMic(){if(Build.VERSION.SDK_INT>=23&&checkSelfPermission(Manifest.permission.RECORD_AUDIO)!=PackageManager.PERMISSION_GRANTED)
  {requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO},60);return;}begin();}
 @Override public void onRequestPermissionsResult(int code,String[] permissions,int[] grant){super.onRequestPermissionsResult(code,permissions,grant);
  if(code==60){if(grant.length>0&&grant[0]==PackageManager.PERMISSION_GRANTED)begin();else condition.setText("MICROPHONE PERMISSION REQUIRED");}}
 void begin(){
  if(running.get())return;
  // 44.1 kHz is the Android-guaranteed AudioRecord sampling rate.
  // Allow fallback for devices whose microphone path prefers another rate.
  for(int rate:new int[]{44100,48000,16000}){
   int size=AudioRecord.getMinBufferSize(rate,AudioFormat.CHANNEL_IN_MONO,AudioFormat.ENCODING_PCM_16BIT);
   if(size<=0)continue;
   AudioRecord candidate=null;
   try{
    candidate=new AudioRecord(MediaRecorder.AudioSource.MIC,rate,
      AudioFormat.CHANNEL_IN_MONO,AudioFormat.ENCODING_PCM_16BIT,Math.max(size,4096));
    if(candidate.getState()!=AudioRecord.STATE_INITIALIZED)throw new IllegalStateException("Microphone not initialized");
    candidate.startRecording();
    audio=candidate;running.set(true);start.setText("PAUSE");condition.setText("MEASURING");
    AudioRecord capture=candidate;worker=new Thread(()->measure(capture),"SoundMeterAudio");worker.start();
    return;
   }catch(Exception ex){
    if(candidate!=null){try{candidate.release();}catch(Exception ignored){}}
   }
  }
  running.set(false);audio=null;start.setText("START");condition.setText("MICROPHONE UNAVAILABLE");
 }
 void measure(AudioRecord capture){
  short[] buf=new short[2048];long last=System.currentTimeMillis();
  double accumulatedPower=0;long accumulatedSamples=0;
  while(running.get() && audio==capture){
   int n;
   try{n=capture.read(buf,0,buf.length);}catch(Exception ex){n=-1;}
   if(n<0){
    // Only show an error if recording was not deliberately paused.
    if(audio==capture && running.compareAndSet(true,false))ui.post(()->{
     if(audio!=capture)return;
     start.setText("START");condition.setText("MICROPHONE INTERRUPTED");
     audio=null;try{capture.release();}catch(Exception ignored){}
    });
    break;
   }
   if(n==0)continue;
   for(int j=0;j<n;j++){double x=buf[j]/32768.0;accumulatedPower+=x*x;}
   accumulatedSamples+=n;
   long now=System.currentTimeMillis();
   if(now-last<200)continue;
   double rms=Math.sqrt(accumulatedPower/Math.max(1,accumulatedSamples));
   accumulatedPower=0;accumulatedSamples=0;last=now;
   // This offset is an illustrative dB estimate, not calibrated dB SPL.
   double dB=SoundMath.estimateLevel(rms,offset);
   ui.post(()->{if(audio==capture)reading(dB);});
  }
 }
 int color(double db){return db<50?GREEN:db<80?AMBER:RED;}
 void reading(double db){if(!running.get())return;
  number.setText(String.format(Locale.UK,"%.1f dB",db));number.setContentDescription(String.format(Locale.UK,"Estimated %.1f decibels",db));
  number.setTextColor(color(db));condition.setText(db<50?"QUIET":db<80?"MODERATE":"LOUD");condition.setTextColor(color(db));
  min=Math.min(min,db);max=Math.max(max,db);sum+=db;count++;
  summary.setText(String.format(Locale.UK,"MIN %.1f     AVG %.1f     MAX %.1f",min,sum/count,max));
  gauge.level=(float)db;gauge.invalidate();plot.add((float)db);
  measurementRows.add(String.format(Locale.UK,"%d,%.1f",System.currentTimeMillis(),db));
 }
 void exportResult(){
  if(measurementRows.isEmpty()){Toast.makeText(this,"Start measuring before exporting",Toast.LENGTH_SHORT).show();return;}
  Intent intent=new Intent(Intent.ACTION_CREATE_DOCUMENT);
  intent.addCategory(Intent.CATEGORY_OPENABLE);
  intent.setType("text/csv");
  intent.putExtra(Intent.EXTRA_TITLE,"Brainy-Elephant-Sound-Meter-"+new SimpleDateFormat("yyyyMMdd-HHmm",Locale.UK).format(new Date())+".csv");
  try{startActivityForResult(intent,EXPORT_FILE_REQUEST);}
  catch(Exception e){Toast.makeText(this,"No file-saving app available",Toast.LENGTH_LONG).show();}
 }
 @Override protected void onActivityResult(int requestCode,int resultCode,Intent data){
  super.onActivityResult(requestCode,resultCode,data);
  if(requestCode!=EXPORT_FILE_REQUEST||resultCode!=RESULT_OK||data==null||data.getData()==null)return;
  Uri uri=data.getData();
  try(OutputStream output=getContentResolver().openOutputStream(uri);
      OutputStreamWriter writer=new OutputStreamWriter(output,StandardCharsets.UTF_8)){
   writer.write("Brainy Elephant Sound Meter - estimated values, not calibrated dB SPL\n");
   writer.write(String.format(Locale.UK,"Minimum,%.1f,Average,%.1f,Maximum,%.1f,Offset,%.0f\n",min,sum/count,max,offset));
   writer.write("Timestamp (Unix ms),Estimated dB\n");
   // Snapshot the result on the UI thread, preventing concurrent modification during export.
   for(String row:new ArrayList<>(measurementRows)){writer.write(row);writer.write("\n");}
   writer.flush();
   Toast.makeText(this,"Result saved",Toast.LENGTH_LONG).show();
  }catch(Exception e){Toast.makeText(this,"Couldn't save result",Toast.LENGTH_LONG).show();}
 }
 void stop(){
  boolean wasRunning=running.getAndSet(false);
  start.setText("START");
  if(wasRunning){condition.setText("PAUSED");condition.setTextColor(WHITE);}
  AudioRecord old=audio;audio=null;
  if(old!=null){try{old.stop();}catch(Exception ignored){}try{old.release();}catch(Exception ignored){}}
 }
 @Override protected void onPause(){stop();if(ad!=null)ad.pause();super.onPause();}
 @Override protected void onResume(){super.onResume();if(ad!=null)ad.resume();}
 @Override protected void onDestroy(){stop();if(ad!=null)ad.destroy();super.onDestroy();}
 class Brand extends View {Paint p=new Paint(3);Brand(){super(MainActivity.this);setContentDescription("Brainy Elephant Be logo");}
  protected void onDraw(Canvas c){float x=getWidth()/2f,y=getHeight()/2f,r=Math.min(x,y)*.93f;
   p.setColor(WHITE);c.drawCircle(x,y,r,p);p.setColor(BLACK);p.setTypeface(Typeface.create(Typeface.SERIF,Typeface.BOLD));
   p.setTextAlign(Paint.Align.CENTER);p.setTextSize(r*1.18f);c.drawText("Be",x,y-(p.ascent()+p.descent())/2,p);}
 }
 class Gauge extends View {
  final Paint p=new Paint(3);
  float level=-1;
  Gauge(){super(MainActivity.this);setContentDescription("Estimated sound-level dial with numbered decibel marks and example sounds");}
  @Override protected void onDraw(Canvas c){
   super.onDraw(c);
   float w=getWidth(),h=getHeight(),dialW=w*.66f;
   float x=dialW*.50f,y=h*.84f,r=Math.min(dialW*.43f,h*.67f);
   float stroke=dp(12);
   RectF arc=new RectF(x-r,y-r,x+r,y+r);
   p.setStyle(Paint.Style.STROKE);p.setStrokeCap(Paint.Cap.BUTT);p.setStrokeWidth(stroke);
   p.setColor(GREEN);c.drawArc(arc,180,75,false,p);
   p.setColor(AMBER);c.drawArc(arc,255,45,false,p);
   p.setColor(RED);c.drawArc(arc,300,60,false,p);
   // Clock-style graduation: small marks every 5 dB, long marks and numerals every 20 dB.
   p.setTypeface(Typeface.DEFAULT_BOLD);p.setTextAlign(Paint.Align.CENTER);
   for(int db=0;db<=120;db+=5){
    double a=Math.toRadians(180+db*1.5);
    float ca=(float)Math.cos(a),sa=(float)Math.sin(a);
    boolean major=db%20==0;
    float tickIn=r+stroke*.60f,tickOut=tickIn+dp(major?11:6);
    p.setStyle(Paint.Style.STROKE);p.setStrokeWidth(dp(major?2:1));p.setColor(WHITE);
    c.drawLine(x+tickIn*ca,y+tickIn*sa,x+tickOut*ca,y+tickOut*sa,p);
    if(major){
     float labelR=tickOut+dp(12);
     p.setStyle(Paint.Style.FILL);p.setTextSize(dp(10));
     c.drawText(Integer.toString(db),x+labelR*ca,y+labelR*sa+dp(4),p);
    }
   }
   p.setStyle(Paint.Style.FILL);p.setColor(WHITE);p.setTextSize(dp(10));
   c.drawText("dB (approx.)",x,y-dp(10),p);
   if(level>=0){
    double a=Math.toRadians(180+Math.min(120,Math.max(0,level))*1.5);
    p.setStrokeWidth(dp(3));p.setStrokeCap(Paint.Cap.ROUND);p.setColor(WHITE);
    c.drawLine(x,y,x+(r-dp(14))*(float)Math.cos(a),y+(r-dp(14))*(float)Math.sin(a),p);
    p.setStyle(Paint.Style.FILL);p.setColor(color(level));c.drawCircle(x,y,dp(5),p);
   }
   // Indicative comparisons, not calibrated reference measurements.
   float tx=w*.71f;
   p.setStyle(Paint.Style.FILL);p.setTextAlign(Paint.Align.LEFT);
   p.setColor(WHITE);p.setTypeface(Typeface.DEFAULT_BOLD);p.setTextSize(dp(11));
   c.drawText("EXAMPLES",tx,dp(22),p);
   String[] names={"Library","Conversation","Vacuum","Traffic","Aeroplane"};
   String[] nums={"40 dB","60 dB","70 dB","85 dB","110 dB"};
   for(int i=0;i<names.length;i++){
    float top=dp(44+i*37);
    p.setColor(0xffededed);p.setTextSize(dp(11));
    c.drawText(names[i],tx,top,p);
    p.setColor(0xffababab);p.setTextSize(dp(10));
    c.drawText("~"+nums[i],tx,top+dp(14),p);
   }
  }
 }
 class Plot extends View {
  Paint p=new Paint(3);float[] values=new float[100];int at=0,used=0;
  Plot(){super(MainActivity.this);setBackgroundColor(0xff262626);}
  void add(float v){values[at]=v;at=(at+1)%100;used=Math.min(used+1,100);invalidate();}
  void reset(){Arrays.fill(values,0);at=used=0;invalidate();}
  @Override protected void onDraw(Canvas c){
   super.onDraw(c);
   float w=getWidth(),h=getHeight(),left=dp(37),right=w-dp(8),top=dp(26),bottom=h-dp(14);
   float plotW=Math.max(1,right-left),plotH=Math.max(1,bottom-top);
   p.setTextAlign(Paint.Align.RIGHT);p.setTypeface(Typeface.DEFAULT);p.setTextSize(dp(10));
   for(int db=0;db<=120;db+=30){
    float y=bottom-db/120f*plotH;
    p.setStyle(Paint.Style.STROKE);p.setStrokeWidth(dp(1));p.setColor(0xff595959);
    c.drawLine(left,y,right,y,p);
    p.setStyle(Paint.Style.FILL);p.setColor(WHITE);
    c.drawText(Integer.toString(db),left-dp(5),y+dp(4),p);
   }
   p.setTextAlign(Paint.Align.LEFT);p.setColor(WHITE);p.setTextSize(dp(11));
   c.drawText("LIVE SOUND LEVEL (dB ESTIMATE)",left,dp(15),p);
   p.setStyle(Paint.Style.STROKE);p.setStrokeWidth(dp(2));p.setColor(WHITE);
   for(int j=1;j<used;j++){
    float v1=values[(at-used+j-1+100)%100],v2=values[(at-used+j+100)%100];
    c.drawLine(left+(j-1)*plotW/99f,bottom-Math.max(0,Math.min(120,v1))/120f*plotH,
       left+j*plotW/99f,bottom-Math.max(0,Math.min(120,v2))/120f*plotH,p);
   }
   p.setStyle(Paint.Style.FILL);
  }
 }
}
