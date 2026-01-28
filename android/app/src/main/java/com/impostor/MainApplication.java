package com.impostor;

import android.app.Application;
import com.facebook.react.PackageList;
import com.facebook.react.ReactApplication;
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint;
import com.facebook.soloader.SoLoader;

public class MainApplication extends ReactApplication {

  @Override
  protected String getJSMainModuleName() {
    return "index";
  }

  @Override
  protected boolean isNewArchEnabled() {
    return BuildConfig.DEBUG ? false : true;
  }

  @Override
  protected Boolean isHermesEnabled() {
    return BuildConfig.DEBUG ? false : true;
  }

  @Override
  protected void onCreate() {
    super.onCreate();
    SoLoader.init(this, /* native exopackage */ BuildConfig.DEBUG ? false : true);
    if (BuildConfig.DEBUG) {
      DevSettingsManager.get().setDevMenuEnabled(true);
    }
  }

  @Override
  protected List<ReactPackage> getPackages() {
    @SuppressWarnings("UnnecessaryLocalVariable")
    List<ReactPackage> packages = new PackageList(this);
    // Packages that cannot be autolinked yet can be added manually here, for example:
    // packages.add(new MyReactNativePackage());
    return packages;
  }

  @Override
  protected String getJSBundleFile() {
    return BuildConfig.DEBUG ? "index.android.bundle" : "index.android.bundle";
  }
}
