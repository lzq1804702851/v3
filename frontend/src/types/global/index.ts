// ============================================
// 全局通用类型
// ============================================

/** 通用键值对 */
type RecordType<T = unknown> = Record<string, T>

/** 可选属性的工具类型 */
type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>

/** 深层 Partial */
type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P]
}

/** 函数类型 */
type Fn<T = void> = (...args: unknown[]) => T

export { RecordType, Optional, DeepPartial, Fn }
