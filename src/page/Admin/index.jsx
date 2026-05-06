import { Button, Card, Chip, Input, Label } from '@heroui/react'
import { useEffect, useMemo, useState } from 'react'
import { adminApi } from '@/api/admin'
import './index.css'

const authKey = 'cloud-link-admin'

const modules = [
  { key: 'products', label: '服务器信息' },
  { key: 'admins', label: '管理员信息' },
  { key: 'news', label: '新闻动态信息' },
  { key: 'orders', label: '订单记录' },
  { key: 'messages', label: '联系信息' },
]

const emptyProduct = {
  type: 1,
  name: '',
  cpu: '',
  gpu: '',
  ram: '',
  ssd: '',
  bandWidth: '',
  dataCharges: '',
  address: '',
  feature: '',
  price: 0,
}

const emptyAdmin = {
  username: '',
  password: '',
  displayName: '',
  role: '管理员',
  enabled: true,
}

const emptyNews = {
  title: '',
  content: '',
  imageUrl: '',
  publishDate: new Date().toISOString().slice(0, 10),
  linkUrl: '#',
  sortOrder: 0,
}

const emptyContact = {
  category: '',
  title: '',
  email: '',
  phone: '',
  address: '',
  note: '',
  sortOrder: 0,
}

const AdminPage = () => {
  const [admin, setAdmin] = useState(() => {
    const raw = localStorage.getItem(authKey)
    return raw ? JSON.parse(raw) : null
  })
  const [loginForm, setLoginForm] = useState({ username: 'admin', password: 'admin' })
  const [loginError, setLoginError] = useState('')

  if (!admin) {
    return (
      <AdminLogin
        form={loginForm}
        error={loginError}
        onChange={setLoginForm}
        onLogin={async () => {
          setLoginError('')
          const { data } = await adminApi.login(loginForm)
          if (data.success) {
            localStorage.setItem(authKey, JSON.stringify(data.admin))
            setAdmin(data.admin)
          } else {
            setLoginError(data.message || '登录失败')
          }
        }}
      />
    )
  }

  return <AdminDashboard admin={admin} onLogout={() => {
    localStorage.removeItem(authKey)
    setAdmin(null)
  }} />
}

const AdminLogin = ({ form, error, onChange, onLogin }) => (
  <main className="admin-login-page">
    <Card className="admin-login-card">
      <div>
        <p className="admin-kicker">CLOUD LINK ADMIN</p>
        <h1 className="admin-login-title">后台管理系统</h1>
        <p className="admin-login-desc">默认账号：admin，默认密码：admin</p>
      </div>
      <div className="admin-form-stack">
        <Field label="账号">
          <Input value={form.username} onChange={(event) => onChange({ ...form, username: event.target.value })} />
        </Field>
        <Field label="密码">
          <Input type="password" value={form.password} onChange={(event) => onChange({ ...form, password: event.target.value })} />
        </Field>
        {error && <p className="admin-error">{error}</p>}
        <Button className="admin-primary" onPress={onLogin}>登录</Button>
      </div>
    </Card>
  </main>
)

const AdminDashboard = ({ admin, onLogout }) => {
  const [active, setActive] = useState('products')

  return (
    <main className="admin-page">
      <aside className="admin-sidebar">
        <div>
          <p className="admin-kicker">CLOUD LINK</p>
          <h1 className="admin-title">后台管理</h1>
        </div>
        <nav className="admin-nav">
          {modules.map((item) => (
            <Button
              key={item.key}
              className={active === item.key ? 'admin-nav-button active' : 'admin-nav-button'}
              onPress={() => setActive(item.key)}
            >
              {item.label}
            </Button>
          ))}
        </nav>
      </aside>
      <section className="admin-main">
        <header className="admin-topbar">
          <div>
            <h2>{modules.find((item) => item.key === active)?.label}</h2>
            <p>{admin.displayName || admin.username} · {admin.role}</p>
          </div>
          <Button variant="bordered" onPress={onLogout}>退出登录</Button>
        </header>
        {active === 'products' && <ProductsPanel />}
        {active === 'admins' && <AdminsPanel />}
        {active === 'news' && <NewsPanel />}
        {active === 'orders' && <OrdersPanel />}
        {active === 'messages' && <MessagesPanel />}
      </section>
    </main>
  )
}

const ProductsPanel = () => (
  <CrudPanel
    title="服务器信息维护"
    emptyItem={emptyProduct}
    load={adminApi.listProducts}
    create={adminApi.createProduct}
    update={adminApi.updateProduct}
    remove={adminApi.deleteProduct}
    fields={[
      ['name', '名称'],
      ['type', '类型', 'number'],
      ['cpu', 'CPU'],
      ['gpu', 'GPU'],
      ['ram', '内存'],
      ['ssd', '存储'],
      ['bandWidth', '带宽'],
      ['dataCharges', '流量费用'],
      ['address', '地区'],
      ['feature', '适用场景'],
      ['price', '价格', 'number'],
    ]}
    columns={[
      ['name', '名称'],
      ['cpu', 'CPU'],
      ['gpu', 'GPU'],
      ['ram', '内存'],
      ['price', '价格'],
    ]}
  />
)

const AdminsPanel = () => (
  <CrudPanel
    title="管理员信息维护"
    emptyItem={emptyAdmin}
    load={adminApi.listAdmins}
    create={adminApi.createAdmin}
    update={adminApi.updateAdmin}
    remove={adminApi.deleteAdmin}
    fields={[
      ['username', '账号'],
      ['password', '密码'],
      ['displayName', '显示名称'],
      ['role', '角色'],
      ['enabled', '启用', 'checkbox'],
    ]}
    columns={[
      ['username', '账号'],
      ['displayName', '显示名称'],
      ['role', '角色'],
      ['enabled', '状态', 'status'],
    ]}
  />
)

const NewsPanel = () => (
  <CrudPanel
    title="新闻动态信息维护"
    emptyItem={emptyNews}
    load={adminApi.listNews}
    create={adminApi.createNews}
    update={adminApi.updateNews}
    remove={adminApi.deleteNews}
    fields={[
      ['title', '标题'],
      ['publishDate', '发布日期', 'date'],
      ['sortOrder', '排序', 'number'],
      ['imageUrl', '图片地址'],
      ['linkUrl', '链接地址'],
      ['content', '新闻内容', 'textarea'],
    ]}
    columns={[
      ['title', '标题'],
      ['publishDate', '发布日期'],
      ['sortOrder', '排序'],
      ['content', '内容'],
    ]}
  />
)

const OrdersPanel = () => {
  const { rows, loading, error, reload } = useAdminList(adminApi.listOrders)

  return (
    <Card className="admin-card">
      <PanelHead title="订单记录查阅" onReload={reload} />
      <DataTable
        loading={loading}
        error={error}
        rows={rows}
        columns={[
          ['id', '订单编号'],
          ['productName', '产品'],
          ['customerName', '联系人'],
          ['phone', '电话'],
          ['quantity', '数量'],
          ['totalAmount', '金额'],
          ['status', '状态'],
          ['createdAt', '创建时间'],
        ]}
      />
    </Card>
  )
}

const MessagesPanel = () => {
  const { rows, loading, error, reload } = useAdminList(adminApi.listMessages)
  const contactCrud = (
    <CrudPanel
      title="联系信息维护"
      emptyItem={emptyContact}
      load={adminApi.listContactInfo}
      create={adminApi.createContactInfo}
      update={adminApi.updateContactInfo}
      remove={adminApi.deleteContactInfo}
      fields={[
        ['category', '分类'],
        ['title', '标题'],
        ['email', '邮箱'],
        ['phone', '电话'],
        ['address', '地址', 'textarea'],
        ['note', '备注'],
        ['sortOrder', '排序', 'number'],
      ]}
      columns={[
        ['category', '分类'],
        ['title', '标题'],
        ['email', '邮箱'],
        ['phone', '电话'],
        ['note', '备注'],
      ]}
    />
  )

  return (
    <div className="admin-stack">
      {contactCrud}
      <Card className="admin-card">
        <PanelHead title="用户留言查阅" onReload={reload} />
        <DataTable
          loading={loading}
          error={error}
          rows={rows}
          columns={[
            ['name', '姓名'],
            ['phone', '电话'],
            ['email', '邮箱'],
            ['message', '留言内容'],
            ['createdAt', '提交时间'],
          ]}
        />
      </Card>
    </div>
  )
}

const CrudPanel = ({ title, emptyItem, load, create, update, remove, fields, columns }) => {
  const { rows, setRows, loading, error, reload } = useAdminList(load)
  const [editing, setEditing] = useState(emptyItem)
  const isEdit = Boolean(editing.id)

  const save = async () => {
    if (isEdit) {
      await update(editing.id, editing)
    } else {
      await create(editing)
    }
    setEditing(emptyItem)
    reload()
  }

  const deleteRow = async (row) => {
    await remove(row.id)
    setRows((current) => current.filter((item) => item.id !== row.id))
  }

  return (
    <Card className="admin-card">
      <PanelHead title={title} onReload={reload} />
      <div className="admin-editor">
        {fields.map(([key, label, type]) => (
          <EditField
            key={key}
            label={label}
            type={type}
            value={editing[key]}
            onChange={(value) => setEditing((current) => ({ ...current, [key]: value }))}
          />
        ))}
        <div className="admin-actions">
          <Button className="admin-primary" onPress={save}>{isEdit ? '保存修改' : '新增数据'}</Button>
          <Button variant="bordered" onPress={() => setEditing(emptyItem)}>清空</Button>
        </div>
      </div>
      <DataTable
        loading={loading}
        error={error}
        rows={rows}
        columns={columns}
        actions={(row) => (
          <div className="row-actions">
            <Button size="sm" variant="bordered" onPress={() => setEditing(row)}>编辑</Button>
            <Button size="sm" variant="danger" onPress={() => deleteRow(row)}>删除</Button>
          </div>
        )}
      />
    </Card>
  )
}

const EditField = ({ label, type, value, onChange }) => (
  <Field label={label}>
    {type === 'textarea' ? (
      <textarea className="admin-textarea" value={value || ''} onChange={(event) => onChange(event.target.value)} />
    ) : type === 'checkbox' ? (
      <label className="admin-check">
        <input type="checkbox" checked={Boolean(value)} onChange={(event) => onChange(event.target.checked)} />
        启用该账号
      </label>
    ) : (
      <Input
        type={type || 'text'}
        value={value ?? ''}
        onChange={(event) => onChange(type === 'number' ? Number(event.target.value) : event.target.value)}
      />
    )}
  </Field>
)

const DataTable = ({ rows, columns, loading, error, actions }) => (
  <div className="admin-table-wrap">
    {loading && <p className="admin-muted">数据加载中...</p>}
    {error && <p className="admin-error">{error}</p>}
    {!loading && !error && (
      <table className="admin-table">
        <thead>
          <tr>
            {columns.map(([, label]) => <th key={label}>{label}</th>)}
            {actions && <th>操作</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map(([key, , type]) => (
                <td key={key}>{formatCell(row[key], type)}</td>
              ))}
              {actions && <td>{actions(row)}</td>}
            </tr>
          ))}
          {rows.length === 0 && (
            <tr>
              <td colSpan={columns.length + (actions ? 1 : 0)} className="empty-cell">暂无数据</td>
            </tr>
          )}
        </tbody>
      </table>
    )}
  </div>
)

const PanelHead = ({ title, onReload }) => (
  <div className="panel-head">
    <h3>{title}</h3>
    <Button size="sm" variant="bordered" onPress={onReload}>刷新</Button>
  </div>
)

const Field = ({ label, children }) => (
  <label className="admin-field">
    <Label>{label}</Label>
    {children}
  </label>
)

const useAdminList = (loader) => {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [version, setVersion] = useState(0)

  useEffect(() => {
    let alive = true
    setLoading(true)
    setError('')
    loader()
      .then(({ data }) => {
        if (alive) setRows(data)
      })
      .catch((err) => {
        if (alive) setError(err.message || '数据加载失败')
      })
      .finally(() => {
        if (alive) setLoading(false)
      })

    return () => {
      alive = false
    }
  }, [loader, version])

  return useMemo(() => ({
    rows,
    setRows,
    loading,
    error,
    reload: () => setVersion((current) => current + 1),
  }), [rows, loading, error])
}

const formatCell = (value, type) => {
  if (type === 'status') {
    return <Chip color={value ? 'success' : 'default'}>{value ? '启用' : '停用'}</Chip>
  }
  if (value === null || value === undefined || value === '') return '-'
  const text = String(value)
  return text.length > 80 ? `${text.slice(0, 80)}...` : text
}

export default AdminPage
