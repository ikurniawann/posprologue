const RawMaterialQuantityCell = () => {
  return (
    <div className='w-100 h-100 min-w-200px'>
      <div className='d-flex align-items-center h-100'>
        <input type='number' className='form-control py-2' />
      </div>
      <span className='text-danger' style={{fontSize: 10}}>
        Quantity belum ditentukan
      </span>
    </div>
  )
}

export {RawMaterialQuantityCell}
