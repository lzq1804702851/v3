<script setup lang="ts">
import { ref, computed } from 'vue'

interface TableRow {
  id: number
  name: string
  type: string
  location: string
  status: 'active' | 'alert' | 'standby'
  lastUpdate: string
  threat: 'high' | 'medium' | 'low'
}

const sortKey = ref<string>('')
const sortOrder = ref<'asc' | 'desc'>('asc')
const searchQuery = ref('')

const tableData = ref<TableRow[]>([
  { id: 1, name: '艾森豪威尔号航母', type: '航母战斗群', location: '波斯湾', status: 'active', lastUpdate: '14:32', threat: 'high' },
  { id: 2, name: 'F-35A隐身战斗机中队', type: '航空兵力', location: '阿联酋达夫拉基地', status: 'active', lastUpdate: '14:28', threat: 'medium' },
  { id: 3, name: '爱国者PAC-3防空连', type: '防空系统', location: '以色列境内', status: 'standby', lastUpdate: '13:55', threat: 'low' },
  { id: 4, name: '第162装甲师', type: '地面兵力', location: '加沙南部(拉法)', status: 'active', lastUpdate: '14:35', threat: 'high' },
  { id: 5, name: '铁穹防御系统', type: '防空系统', location: '以色列全境', status: 'active', lastUpdate: '14:20', threat: 'medium' },
  { id: 6, name: '革命卫队圣城旅', type: '特种部队', location: '伊朗/叙利亚', status: 'alert', lastUpdate: '14:15', threat: 'high' },
  { id: 7, name: '胡塞武装导弹部队', type: '导弹部队', location: '也门萨那', status: 'active', lastUpdate: '14:18', threat: 'high' },
  { id: 8, name: 'EA-18G咆哮者', type: '电子战机', location: '阿联酋', status: 'standby', lastUpdate: '13:40', threat: 'medium' },
])

const filteredData = computed(() => {
  let data = tableData.value
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    data = data.filter(r => r.name.toLowerCase().includes(q) || r.type.toLowerCase().includes(q) || r.location.toLowerCase().includes(q))
  }
  if (sortKey.value) {
    data = [...data].sort((a, b) => {
      const va = (a as any)[sortKey.value]
      const vb = (b as any)[sortKey.value]
      return sortOrder.value === 'asc' ? String(va).localeCompare(String(vb)) : String(vb).localeCompare(String(va))
    })
  }
  return data
})

function toggleSort(key: string) {
  if (sortKey.value === key) {
    sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortKey.value = key
    sortOrder.value = 'asc'
  }
}

const statusMap: Record<string, { label: string; cls: string }> = {
  active: { label: '活跃', cls: 'status-active' },
  alert: { label: '警戒', cls: 'status-alert' },
  standby: { label: '待命', cls: 'status-standby' },
}

const threatMap: Record<string, { label: string; cls: string }> = {
  high: { label: '高', cls: 'threat-high' },
  medium: { label: '中', cls: 'threat-medium' },
  low: { label: '低', cls: 'threat-low' },
}
</script>

<template>
  <section id="table" class="section">
    <h2 class="section-title">表格 Table</h2>
    <p class="section-desc">数据表格组件，支持排序、筛选和状态标签，适用于兵力清单和目标列表。</p>

    <div class="demo-block">
      <div class="table-toolbar">
        <input
          v-model="searchQuery"
          class="table-search"
          placeholder="搜索兵力/装备..."
        />
        <span class="table-count">共 {{ filteredData.length }} 条记录</span>
      </div>

      <div class="sc-table-wrapper">
        <table class="sc-table">
          <thead>
            <tr>
              <th @click="toggleSort('id')">ID {{ sortKey === 'id' ? (sortOrder === 'asc' ? '↑' : '↓') : '' }}</th>
              <th @click="toggleSort('name')">名称 {{ sortKey === 'name' ? (sortOrder === 'asc' ? '↑' : '↓') : '' }}</th>
              <th @click="toggleSort('type')">类型 {{ sortKey === 'type' ? (sortOrder === 'asc' ? '↑' : '↓') : '' }}</th>
              <th @click="toggleSort('location')">位置 {{ sortKey === 'location' ? (sortOrder === 'asc' ? '↑' : '↓') : '' }}</th>
              <th>状态</th>
              <th>威胁等级</th>
              <th>更新</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in filteredData" :key="row.id">
              <td class="td-id">{{ row.id }}</td>
              <td class="td-name">{{ row.name }}</td>
              <td>{{ row.type }}</td>
              <td>{{ row.location }}</td>
              <td><span class="status-tag" :class="statusMap[row.status].cls">{{ statusMap[row.status].label }}</span></td>
              <td><span class="threat-tag" :class="threatMap[row.threat].cls">{{ threatMap[row.threat].label }}</span></td>
              <td class="td-time">{{ row.lastUpdate }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
@use '@/styles/variables' as *;

.section { margin-bottom: $spacing-2xl; }
.section-title {
  color: $color-accent; font-size: $font-size-xl;
  margin-bottom: $spacing-xs; padding-bottom: $spacing-sm;
  border-bottom: 1px solid $color-border-base;
}
.section-desc { color: $color-text-secondary; font-size: $font-size-sm; margin-bottom: $spacing-lg; }
.demo-block {
  margin-bottom: $spacing-lg; padding: $spacing-base;
  background: $color-bg-surface; border: 1px solid $color-border-light; border-radius: $border-radius-md;
}
.demo-label { color: $color-text-secondary; font-size: $font-size-sm; margin-bottom: $spacing-sm; }

.table-toolbar {
  display: flex; justify-content: space-between; align-items: center; margin-bottom: $spacing-sm;
}
.table-search {
  width: 240px; height: 32px; padding: 0 $spacing-sm;
  background: $color-bg-elevated; border: 1px solid $color-border-base;
  border-radius: $border-radius-base; color: $color-text-primary; font-size: $font-size-sm;
  &:focus { outline: none; border-color: $color-accent; }
}
.table-count { color: $color-text-tertiary; font-size: $font-size-xs; }

.sc-table-wrapper { overflow-x: auto; }
.sc-table {
  width: 100%; border-collapse: collapse; font-size: $font-size-sm;
  th, td { padding: $spacing-sm $spacing-base; text-align: left; border-bottom: 1px solid $color-border-light; }
  th {
    color: $color-text-secondary; font-weight: $font-weight-medium;
    cursor: pointer; white-space: nowrap; user-select: none;
    &:hover { color: $color-accent; }
  }
  tbody tr { transition: background $transition-fast;
    &:hover { background: $color-bg-hover; }
  }
}

.td-id { color: $color-text-tertiary; font-family: $font-family-digital; }
.td-name { color: $color-text-primary; font-weight: $font-weight-medium; }
.td-time { color: $color-accent; font-family: $font-family-digital; }

.status-tag {
  display: inline-block; padding: 1px 8px; border-radius: $border-radius-base;
  font-size: $font-size-xs; font-weight: $font-weight-medium;
  &.status-active { color: $color-success; background: rgba($color-success, 0.1); }
  &.status-alert { color: $color-warning; background: rgba($color-warning, 0.1); }
  &.status-standby { color: $color-info; background: rgba($color-info, 0.1); }
}

.threat-tag {
  display: inline-block; padding: 1px 8px; border-radius: $border-radius-base;
  font-size: $font-size-xs; font-weight: $font-weight-medium;
  &.threat-high { color: $color-danger; background: rgba($color-danger, 0.1); }
  &.threat-medium { color: $color-warning; background: rgba($color-warning, 0.1); }
  &.threat-low { color: $color-success; background: rgba($color-success, 0.1); }
}
</style>
