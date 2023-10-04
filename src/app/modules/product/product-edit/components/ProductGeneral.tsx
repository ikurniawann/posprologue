import React, {useCallback, useState} from 'react'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {useDropzone} from 'react-dropzone'
import {KTIcon} from '@/_metronic/helpers'
import ReactQuill from 'react-quill'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'

const creatableBrand = [
  {
    label: 'Brand A',
    value: 'Brand A',
  },
  {
    label: 'Brand B',
    value: 'Brand B',
  },
]

const ProductGeneral = () => {
  const [files, setFiles] = useState([])
  const [value, setValue] = useState('')
  const [brands, setBrands] = useState(creatableBrand)

  const onDrop = useCallback((acceptedFiles) => {
    processFile(acceptedFiles)
  }, [])

  const {getInputProps} = useDropzone({onDrop})

  const processFile = async (acceptedFiles) => {
    const arrFiles: any = await Promise.all(
      acceptedFiles.map((file) => {
        return new Promise((resolve) => {
          const reader = new FileReader()

          reader.onabort = () => console.log('file reading was aborted')
          reader.onerror = () => console.log('file reading has failed')
          reader.onload = () => {
            const binaryStr = reader.result
            resolve(binaryStr)
          }
          reader.readAsDataURL(file)
        })
      })
    )
    setFiles(arrFiles)
  }

  return (
    <>
      <div className='card card-flush'>
        <div className='card-header'>
          <div className='card-title'>
            <h2>General</h2>
          </div>
        </div>
        <div className='card-body pt-0'>
          <div className='row'>
            <div className='mb-10 col-12 col-lg-6'>
              <InputGroup label='Product Name' placeholder='Product name' />
            </div>
            <div className='mb-10 col-12 col-lg-6'>
              <InputGroup label='Product Code' placeholder='Product code' />
            </div>
          </div>
          <div className='row'>
            <div className='col-12 mb-10'>
              <label className='required form-label'>Product Category</label>
              <DropdownSelect
                options={[
                  {label: 'Category A', value: 0},
                  {label: 'Category B', value: 1},
                ]}
                placeholder='Select Category'
              />
            </div>
          </div>
          <div className='row'>
            <div className='col-6 mb-10'>
              <label className='required form-label'>Brand</label>
              <DropdownSelect
                options={brands}
                isCreatable
                onCreateOption={(inputValue) => {
                  setBrands((prevs) => [...prevs, {label: inputValue, value: inputValue}])
                }}
                placeholder='Select/create brand'
              />
            </div>
            <div className='col-6 mb-10'>
              <label className='required form-label'>Tags</label>
              <DropdownSelect
                options={brands}
                isCreatable
                isMulti
                onCreateOption={(inputValue) => {
                  setBrands((prevs) => [...prevs, {label: inputValue, value: inputValue}])
                }}
                placeholder='Select/create brand'
              />
            </div>
          </div>
          <div className='row'>
            <div className='col-12'>
              <label className='required form-label'>Description</label>
              <ReactQuill theme='snow' value={value} onChange={setValue} />
            </div>
          </div>
        </div>
      </div>
      <div className='card card-flush py-4 mt-5'>
        <div className='card-header'>
          <div className='card-title'>
            <h2>Media</h2>
          </div>
        </div>
        <div className='card-body pt-0'>
          <div className='fv-row mb-2 position-relative'>
            <input
              {...getInputProps()}
              className='opacity-0 position-absolute top-0 left-0 w-100 h-100'
              style={{display: 'block'}}
            />
            <div className='dropzone' id='kt_ecommerce_add_product_media'>
              {files?.length === 0 && (
                <div className='dz-message needsclick'>
                  <i className='ki-duotone ki-file-up text-primary fs-3x'>
                    <span className='path1' />
                    <span className='path2' />
                  </i>
                  <div className='ms-4'>
                    <h3 className='fs-5 fw-bold text-gray-900 mb-1'>
                      Drop files here or click to upload.
                    </h3>
                    <span className='fs-7 fw-semibold text-gray-400'>Upload up to 10 files</span>
                  </div>
                </div>
              )}
              {files?.length > 0 && (
                <div className='row'>
                  {files?.map((file, index) => (
                    <div className='col-2' key={`file-${index}`}>
                      <div className='image-input image-input-empty image-input-outline image-input-placeholder w-100 mb-3'>
                        <div className='ratio ratio-1x1 w-100'>
                          <img src={file} className='rounded object-fit-cover' />
                        </div>
                        <button
                          className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow'
                          data-kt-image-input-action='change'
                          data-bs-toggle='tooltip'
                          title='Change avatar'
                          onClick={() => {
                            const copyFiles = [...files]
                            setFiles(copyFiles.filter((_, i) => i !== index))
                          }}
                        >
                          <KTIcon iconName='abstract-11' />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className='text-muted fs-7'>Set the product media gallery.</div>
        </div>
      </div>
    </>
  )
}

export {ProductGeneral}
