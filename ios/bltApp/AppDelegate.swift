import UIKit
import React
import React_RCTAppDelegate
import ReactAppDependencyProvider
import Firebase

@main
class AppDelegate: UIResponder, UIApplicationDelegate {
  var window: UIWindow?

  var reactNativeDelegate: ReactNativeDelegate?
  var reactNativeFactory: RCTReactNativeFactory?

  func application(
    _ application: UIApplication,
    didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]? = nil
  ) -> Bool {
    // Must run before anything touches @react-native-firebase modules (e.g. Crashlytics'
    // native crash handler installs itself as part of this call).
    FirebaseApp.configure()

    let delegate = ReactNativeDelegate()
    let factory = RCTReactNativeFactory(delegate: delegate)
    delegate.dependencyProvider = RCTAppDependencyProvider()

    reactNativeDelegate = delegate
    reactNativeFactory = factory

    // Window creation and startReactNative happen in SceneDelegate (UIScene lifecycle).
    return true
  }

  func application(
    _ application: UIApplication,
    configurationForConnecting connectingSceneSession: UISceneSession,
    options: UIScene.ConnectionOptions
  ) -> UISceneConfiguration {
    let config = UISceneConfiguration(name: "Default Configuration", sessionRole: connectingSceneSession.role)
    config.delegateClass = SceneDelegate.self
    return config
  }

  func showSplashScreen() {
    if let splashClass = NSClassFromString("SplashView") as? NSObject.Type,
        let splashInstance = splashClass.perform(NSSelectorFromString("sharedInstance"))?.takeUnretainedValue() as? NSObject {
        splashInstance.perform(NSSelectorFromString("showSplash"))
    }
    applySplashVariant()
  }

  /// Saved by JS (splash-variant.ts) via RN `Settings` -> UserDefaults, so a change applies on the next launch.
  /// Variant "b" = alternate full-screen image, drawn over the default LaunchScreen.storyboard content
  /// inside react-native-splash-view's window (so hideSplash() fades it out too).
  private func applySplashVariant() {
    guard UserDefaults.standard.string(forKey: "splashVariant") == "b",
          let image = UIImage(named: "splashB") else { return }
    let splashWindow = UIApplication.shared.connectedScenes
      .compactMap { $0 as? UIWindowScene }
      .flatMap { $0.windows }
      .first { $0.windowLevel == UIWindow.Level.alert + 1 }
    guard let host = splashWindow?.rootViewController?.view else { return }
    let imageView = UIImageView(image: image)
    imageView.contentMode = .scaleAspectFill
    imageView.clipsToBounds = true
    imageView.frame = host.bounds
    imageView.autoresizingMask = [.flexibleWidth, .flexibleHeight]
    host.addSubview(imageView)
  }
}

class ReactNativeDelegate: RCTDefaultReactNativeFactoryDelegate {
  override func sourceURL(for bridge: RCTBridge) -> URL? {
    self.bundleURL()
  }

  override func bundleURL() -> URL? {
#if DEBUG
    RCTBundleURLProvider.sharedSettings().jsBundleURL(forBundleRoot: "index")
#else
    Bundle.main.url(forResource: "main", withExtension: "jsbundle")
#endif
  }
}
